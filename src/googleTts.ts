// Speech from Google Cloud Text-to-Speech with multi-layer caching:
// 1) In-memory cache -> 2) Browser Cache API / Native cache -> 3) Firebase Storage (`tts_cache/...`)
// -> 4) Google TTS API (only when allowed by subscription tier; Free plan plays cached MP3s only).
// Slow playback (0.7x) NEVER re-calls Google TTS — it reuses the cached 1.0x MP3 with audio.playbackRate = 0.7.
import { File, Paths } from 'expo-file-system';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { Platform } from 'react-native';
import { playUri } from './idAudio';
import { firebaseAuth, firebaseStorage } from './lib/firebase';

const KEY = process.env.EXPO_PUBLIC_GOOGLE_TTS_API_KEY;
export const googleTtsOn = !!KEY || !!firebaseStorage;

/** Paid Google TTS API calls are blocked for Free-tier users (cached MP3s still play freely). */
let allowPaidTtsApi = true;
export function setAllowPaidTtsApi(allow: boolean) {
  allowPaidTtsApi = allow;
}

/** Google's language code when it differs from the one the app uses. */
const CODE: Record<string, string> = { 'zh-CN': 'cmn-CN' };
/** Named speakers: four women and three men. Without one, Google picks the language's default voice. */
export type Voice = 'f1' | 'f2' | 'f3' | 'f4' | 'm1' | 'm2' | 'm3';
const VOICES: Record<string, Record<Voice, string>> = {
  'zh-CN': {
    f1: 'cmn-CN-Chirp3-HD-Aoede', f2: 'cmn-CN-Chirp3-HD-Despina', f3: 'cmn-CN-Chirp3-HD-Achernar', f4: 'cmn-CN-Chirp3-HD-Callirrhoe',
    m1: 'cmn-CN-Chirp3-HD-Achird', m2: 'cmn-CN-Chirp3-HD-Algenib', m3: 'cmn-CN-Chirp3-HD-Charon',
  },
  'ja-JP': {
    f1: 'ja-JP-Chirp3-HD-Aoede', f2: 'ja-JP-Chirp3-HD-Despina', f3: 'ja-JP-Chirp3-HD-Achernar', f4: 'ja-JP-Chirp3-HD-Callirrhoe',
    m1: 'ja-JP-Chirp3-HD-Achird', m2: 'ja-JP-Chirp3-HD-Algenib', m3: 'ja-JP-Chirp3-HD-Charon',
  },
  'id-ID': {
    f1: 'id-ID-Chirp3-HD-Aoede', f2: 'id-ID-Chirp3-HD-Despina', f3: 'id-ID-Chirp3-HD-Achernar', f4: 'id-ID-Chirp3-HD-Callirrhoe',
    m1: 'id-ID-Chirp3-HD-Achird', m2: 'id-ID-Chirp3-HD-Algenib', m3: 'id-ID-Chirp3-HD-Charon',
  },
  'tr-TR': {
    f1: 'tr-TR-Chirp3-HD-Aoede', f2: 'tr-TR-Chirp3-HD-Despina', f3: 'tr-TR-Chirp3-HD-Achernar', f4: 'tr-TR-Chirp3-HD-Callirrhoe',
    m1: 'tr-TR-Chirp3-HD-Achird', m2: 'tr-TR-Chirp3-HD-Algenib', m3: 'tr-TR-Chirp3-HD-Charon',
  },
  'en-US': {
    f1: 'en-US-Chirp3-HD-Aoede', f2: 'en-US-Chirp3-HD-Despina', f3: 'en-US-Chirp3-HD-Achernar', f4: 'en-US-Chirp3-HD-Callirrhoe',
    m1: 'en-US-Chirp3-HD-Achird', m2: 'en-US-Chirp3-HD-Algenib', m3: 'en-US-Chirp3-HD-Charon',
  },
};

const WAVENET_VOICES: Record<string, { f: string; m: string }> = {
  'zh-CN': { f: 'cmn-CN-Wavenet-A', m: 'cmn-CN-Wavenet-B' },
  'ja-JP': { f: 'ja-JP-Wavenet-B', m: 'ja-JP-Wavenet-C' },
  'en-US': { f: 'en-US-Wavenet-F', m: 'en-US-Wavenet-D' },
  'tr-TR': { f: 'tr-TR-Wavenet-A', m: 'tr-TR-Wavenet-B' },
  'id-ID': { f: 'id-ID-Wavenet-A', m: 'id-ID-Wavenet-B' },
};

export function isShortIsolatedWord(text: string, lang: string): boolean {
  const clean = text.replace(/[\s.,?!。，？！、;:'"“”‘’()（）\-~…]+/g, '').trim();
  if (!clean) return false;
  if (lang === 'zh-CN' || lang === 'ja-JP') {
    return [...clean].length <= 3;
  }
  const trimmed = text.replace(/[.,?!;:'"“”‘’()]+/g, '').trim();
  return !/\s/.test(trimmed) && [...clean].length <= 5;
}

const WEB_CACHE_NAME = 'momoring-tts-mp3-v2';
// Standard TTS synthesis rate — slow playback always reuses this exact cached MP3 via playbackRate = 0.7.
const BASE_TTS_RATE = 0.88;

const memCache = new Map<string, Promise<string>>();
let storageDenied = false;
let storageUid: string | null = null;
let seq = 0; // a newer line, or a screen change, cancels a line that is still downloading
export const cancelGoogleTts = () => { seq++; };

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const hash = (s: string) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(16);
};

export function ttsStoragePath(lang: string, voice: Voice | undefined, text: string): string {
  const v = voice ?? 'f1';
  if (isShortIsolatedWord(text, lang)) {
    return `tts_cache_v2/${lang}/wavenet_${v}/${hash(`${lang}|wavenet|${v}|${text}`)}.mp3`;
  }
  return `tts_cache/${lang}/${v}/${hash(`${lang}|${v}|${text}`)}.mp3`;
}

async function readWebCache(cacheKey: string): Promise<string | null> {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(WEB_CACHE_NAME);
    const res = await cache.match(cacheKey);
    if (!res) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

async function writeWebCache(cacheKey: string, data: Uint8Array): Promise<void> {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(WEB_CACHE_NAME);
    const ab = new ArrayBuffer(data.byteLength);
    new Uint8Array(ab).set(data);
    await cache.put(cacheKey, new Response(new Blob([ab], { type: 'audio/mpeg' }), { headers: { 'Content-Type': 'audio/mpeg' } }));
  } catch {
    /* ignore quota/security errors */
  }
}

async function resolveCachedOrSynthesize(
  text: string,
  lang: string,
  voice?: Voice,
  explicitStoragePath?: string,
): Promise<string> {
  const v: Voice = voice ?? 'f1';
  const useWavenet = isShortIsolatedWord(text, lang);
  const gender: 'f' | 'm' = v.startsWith('m') ? 'm' : 'f';
  const name = useWavenet
    ? (WAVENET_VOICES[lang]?.[gender] ?? VOICES[lang]?.[v])
    : VOICES[lang]?.[v];
  const storagePath =
    useWavenet && (!explicitStoragePath || !explicitStoragePath.startsWith('tts_cache_v2/'))
      ? ttsStoragePath(lang, v, text)
      : (explicitStoragePath || ttsStoragePath(lang, v, text));
  const webCacheKey = `https://momoring.local/${storagePath}`;

  // 1) Native local cache check
  if (Platform.OS !== 'web') {
    const file = new File(Paths.cache, `gtts-${hash(storagePath)}.mp3`);
    if (file.exists) return file.uri;
  } else {
    // 1) Browser Cache API check
    const cachedUrl = await readWebCache(webCacheKey);
    if (cachedUrl) return cachedUrl;
  }

  // 2) Firebase Storage cache lookup (allowed for ALL tiers including Free!)
  const curUid = firebaseAuth?.currentUser?.uid ?? null;
  if (curUid !== storageUid) {
    storageUid = curUid;
    storageDenied = false;
  }
  if (firebaseStorage && !storageDenied) {
    try {
      const url = await getDownloadURL(ref(firebaseStorage, storagePath));
      return url;
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === 'storage/unauthorized' || code === 'storage/unauthenticated') {
        storageDenied = true;
      }
      /* cache miss in Firebase Storage */
    }
  }

  // 3) Free-plan guardrail: block paid Google TTS API calls when not in cache
  if (!allowPaidTtsApi || !KEY) {
    throw new Error('Cached MP3 unavailable and paid TTS API blocked/unconfigured');
  }

  // 4) Call Google Cloud TTS once at base speaking rate, then persist to cache + Firebase Storage
  const ttsEndpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${KEY}`;
  let res = await fetch(ttsEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: CODE[lang] ?? lang, ...(name ? { name } : {}) },
      audioConfig: { audioEncoding: 'MP3', speakingRate: BASE_TTS_RATE },
    }),
  });
  if (res.status === 400 && name) {
    // Retry once with the default voice and no custom speakingRate if Chirp3-HD rejects the request.
    res = await fetch(ttsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice: { languageCode: CODE[lang] ?? lang },
        audioConfig: { audioEncoding: 'MP3' },
      }),
    });
  }
  if (!res.ok) throw new Error(`Google TTS ${res.status}`);
  const { audioContent } = (await res.json()) as { audioContent: string };
  const data = bytes(audioContent);

  // Best-effort upload to Firebase Storage for cross-device/all-user reuse (only when signed in)
  if (firebaseStorage && firebaseAuth?.currentUser) {
    uploadBytes(ref(firebaseStorage, storagePath), data, { contentType: 'audio/mpeg' }).catch(() => {});
  }

  if (Platform.OS === 'web') {
    await writeWebCache(webCacheKey, data);
    const ab = new ArrayBuffer(data.byteLength);
    new Uint8Array(ab).set(data);
    return URL.createObjectURL(new Blob([ab], { type: 'audio/mpeg' }));
  }
  const file = new File(Paths.cache, `gtts-${hash(storagePath)}.mp3`);
  if (!file.exists) {
    file.create();
    await file.write(data);
  }
  return file.uri;
}

/**
 * Reads `text` aloud in `lang`.
 * Slow mode (`rate <= 0.75`) NEVER re-calls Google TTS: it reuses the exact cached MP3 with `playbackRate = 0.7`.
 */
export function speakGoogle(
  text: string,
  lang: string,
  rate: number,
  onFail: () => void,
  voice?: Voice,
  onDone?: () => void,
  audioStoragePath?: string,
) {
  const mine = ++seq;
  const playRate = rate <= 0.75 ? 0.7 : 1;
  const k = `${lang}|${voice ?? 'f1'}|${audioStoragePath ?? ''}|${text}`;
  let p = memCache.get(k);
  if (!p) {
    p = resolveCachedOrSynthesize(text, lang, voice, audioStoragePath);
    memCache.set(k, p);
    p.catch(() => memCache.delete(k));
  }
  p.then((uri) => {
    if (mine === seq && !playUri(uri, () => { if (mine === seq) onDone?.(); }, playRate, () => { if (mine === seq) onFail(); })) onFail();
  }).catch(() => {
    if (mine === seq) onFail();
  });
}
