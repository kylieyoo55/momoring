// Speech from Google Cloud Text-to-Speech. Used by say() in ui.tsx whenever EXPO_PUBLIC_GOOGLE_TTS_API_KEY is set;
// without a key, or when a request fails, say() falls back to the recorded clips and the phone voice.
import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { playUri } from './idAudio';

const KEY = process.env.EXPO_PUBLIC_GOOGLE_TTS_API_KEY;
export const googleTtsOn = !!KEY;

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

const cache = new Map<string, Promise<string>>(); // one request per line of text, then the audio is reused
let seq = 0; // a newer line, or a screen change, cancels a line that is still downloading
export const cancelGoogleTts = () => { seq++; };

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const hash = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(16); };

/** Calibrates app rate to relaxed, natural Chirp3-HD pacing (Chirp3-HD clamps very low rates around 0.72). */
function chirpRate(rate: number): { ttsRate: number; playRate: number } {
  const ttsRate = rate <= 0.65 ? 0.72 : Math.max(0.72, Math.min(0.82, +(rate * 0.88).toFixed(2)));
  const playRate = rate <= 0.65 ? 0.84 : 1;
  return { ttsRate, playRate };
}

async function fetchAudio(text: string, lang: string, ttsRate: number, voice?: Voice): Promise<string> {
  const name = VOICES[lang]?.[voice ?? 'f1'];
  const res = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: { text }, voice: { languageCode: CODE[lang] ?? lang, ...(name ? { name } : {}) }, audioConfig: { audioEncoding: 'MP3', speakingRate: ttsRate } }),
  });
  if (!res.ok) throw new Error(`Google TTS ${res.status}`);
  const { audioContent } = (await res.json()) as { audioContent: string };
  const data = bytes(audioContent);
  if (Platform.OS === 'web') return URL.createObjectURL(new Blob([data], { type: 'audio/mpeg' }));
  const file = new File(Paths.cache, `gtts-${hash(`${lang}|${ttsRate}|${name ?? ''}|${text}`)}.mp3`);
  if (!file.exists) { file.create(); await file.write(data); }
  return file.uri;
}

/** Reads `text` aloud in `lang` at a relaxed local pace. Calls onFail when Google's voice can't be used. */
export function speakGoogle(text: string, lang: string, rate: number, onFail: () => void, voice?: Voice, onDone?: () => void) {
  const mine = ++seq;
  const { ttsRate, playRate } = chirpRate(rate);
  const k = `${lang}|${ttsRate}|${voice ?? ''}|${text}`;
  let p = cache.get(k);
  if (!p) {
    p = fetchAudio(text, lang, ttsRate, voice);
    cache.set(k, p);
    p.catch(() => cache.delete(k));
  }
  p.then((uri) => { if (mine === seq && !playUri(uri, () => { if (mine === seq) onDone?.(); }, playRate)) onFail(); }).catch(() => { if (mine === seq) onFail(); });
}
