// Plays the recorded audio clip for a line of text, if one exists. Returns false when there is none,
// so the caller can fall back to Google TTS or the phone's voice.
import { Platform } from 'react-native';
import { Asset } from 'expo-asset';
import { type AudioPlayer, createAudioPlayer } from 'expo-audio';
import { ID_CLIPS } from './idClips';
import { JA_CLIPS } from './jaClips';
import { initAudio } from './sfx';

const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const toHira = (s: string) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const toKata = (s: string) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

type ClipIndex = { exact: Map<string, number>; norm: Map<string, number> };
const toIndex = (clips: Record<string, number>): ClipIndex => {
  const exact = new Map<string, number>();
  const normMap = new Map<string, number>();
  for (const [text, mod] of Object.entries(clips)) {
    const key = text.normalize('NFC');
    if (!exact.has(key)) exact.set(key, mod);
    const nk = norm(key);
    if (nk && !normMap.has(nk)) normMap.set(nk, mod);
  }
  return { exact, norm: normMap };
};

/* Recorded clips per language. A language with no clips falls back to Google TTS / phone voice. */
const LOOKUP: Record<string, ClipIndex> = { 'id-ID': toIndex(ID_CLIPS), 'ja-JP': toIndex(JA_CLIPS) };

function lookupClip(lang: string, text: string): number | undefined {
  const idx = LOOKUP[lang];
  if (!idx) return undefined;
  const t = text.normalize('NFC');
  const direct = idx.exact.get(t) ?? idx.norm.get(norm(t));
  if (direct !== undefined) return direct;
  if (lang === 'ja-JP') {
    const hira = toHira(t);
    const hiraHit = idx.exact.get(hira) ?? idx.norm.get(norm(hira));
    if (hiraHit !== undefined) return hiraHit;
    const kata = toKata(t);
    const kataHit = idx.exact.get(kata) ?? idx.norm.get(norm(kata));
    if (kataHit !== undefined) return kataHit;
  }
  return undefined;
}

export const hasClip = (lang: string, text: string): boolean => lookupClip(lang, text) !== undefined;

/* Native (iOS/Android app): one player per clip. */
const players = new Map<number | string, AudioPlayer>();
let activeNativeSub: { remove: () => void } | null = null;
const clearNativeSub = () => {
  if (activeNativeSub) {
    try { activeNativeSub.remove(); } catch { /* ignore */ }
    activeNativeSub = null;
  }
};

/* Web (Safari, Chrome on a phone): iOS only lets an <audio> element play after a tap, and a
   new element is blocked again. So one shared element is unlocked on the first tap, then reused
   for every clip, including clips that start when a card opens. */
const SILENT_WAV = 'data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
let webEl: HTMLAudioElement | null = null;
let webPlaySeq = 0;
let webUnlocked = false;

if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof Audio !== 'undefined') {
  webEl = new Audio();
  webEl.preload = 'auto';
  const removeUnlockListeners = () => {
    window.removeEventListener('click', unlock, true);
    window.removeEventListener('touchend', unlock, true);
  };
  const unlock = () => {
    if (!webEl || webUnlocked || webPlaySeq > 0) {
      if (webUnlocked || webPlaySeq > 0) removeUnlockListeners();
      return;
    }
    webEl.src = SILENT_WAV;
    webEl.play()
      .then(() => {
        webUnlocked = true;
        removeUnlockListeners();
      })
      .catch(() => { /* keep listeners until a gesture actually unlocks audio */ });
  };
  window.addEventListener('click', unlock, true);
  window.addEventListener('touchend', unlock, true);
}

function playWebAudio(src: string, playbackRate: number, onFail?: () => void, onDone?: () => void): boolean {
  if (!webEl) return false;
  const mySeq = ++webPlaySeq;
  let settled = false;
  webEl.onended = null;
  webEl.onerror = null;
  webEl.onloadedmetadata = null;
  webEl.pause();
  webEl.defaultPlaybackRate = playbackRate;
  webEl.playbackRate = playbackRate;
  if (webEl.src !== src) {
    webEl.src = src;
  } else if (webEl.readyState > 0) {
    try { webEl.currentTime = 0; } catch { /* ignore */ }
  }
  webEl.onloadedmetadata = () => {
    if (webEl && mySeq === webPlaySeq) webEl.playbackRate = playbackRate;
  };
  webEl.onended = () => {
    if (mySeq !== webPlaySeq || settled) return;
    settled = true;
    if (webEl) { webEl.onended = null; webEl.onerror = null; webEl.onloadedmetadata = null; }
    onDone?.();
  };
  webEl.onerror = () => {
    if (mySeq !== webPlaySeq || settled) return;
    settled = true;
    if (webEl) { webEl.onended = null; webEl.onerror = null; webEl.onloadedmetadata = null; }
    if (onFail) onFail(); else onDone?.();
  };
  webEl.play()
    .then(() => {
      webUnlocked = true;
      if (webEl && mySeq === webPlaySeq) webEl.playbackRate = playbackRate;
    })
    .catch(() => {
      if (mySeq !== webPlaySeq || settled) return;
      settled = true;
      if (webEl) { webEl.onended = null; webEl.onerror = null; webEl.onloadedmetadata = null; }
      if (onFail) onFail(); else onDone?.();
    });
  return true;
}

function playNativePlayer(p: AudioPlayer, playbackRate: number, onDone?: () => void) {
  clearNativeSub();
  if (onDone) {
    activeNativeSub = p.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        clearNativeSub();
        onDone();
      }
    });
  }
  p.seekTo(0).catch(() => {});
  try { p.setPlaybackRate(playbackRate); } catch { /* ignore */ }
  p.play();
}

// onFail runs when the browser refuses to play, so the caller can fall back to another voice.
/** Stops whatever clip is playing. */
const extra = new Set<AudioPlayer>(); // players made elsewhere (bare syllables) that stopIdClip must also stop
export const registerPlayer = (p: AudioPlayer) => { extra.add(p); };
export function stopIdClip() {
  webPlaySeq++;
  clearNativeSub();
  if (webEl) {
    webEl.onended = null;
    webEl.onerror = null;
    webEl.onloadedmetadata = null;
    webEl.pause();
  }
  for (const p of players.values()) p.pause();
  for (const p of extra) { try { p.pause(); } catch { /* already released */ } }
}

/** Plays a downloaded audio file or blob URL (Google Text-to-Speech). Returns false when it can't start. */
export function playUri(uri: string, onDone?: () => void, playbackRate = 1, onFail?: () => void): boolean {
  initAudio();
  if (Platform.OS === 'web') {
    return playWebAudio(uri, playbackRate, onFail, onDone);
  }
  try {
    let p = players.get(uri);
    if (!p) { p = createAudioPlayer({ uri }); players.set(uri, p); }
    playNativePlayer(p, playbackRate, onDone);
    return true;
  } catch {
    return false;
  }
}

/** Plays a recorded clip (supports 0.7x slow playbackRate without extra API calls). */
export function playClip(lang: string, text: string, onFail: () => void, onDone?: () => void, playbackRate = 1): boolean {
  const mod = lookupClip(lang, text);
  if (mod === undefined) return false;
  initAudio();
  if (Platform.OS === 'web') {
    const uri = typeof mod === 'string' ? mod : Asset.fromModule(mod).uri;
    return playWebAudio(uri, playbackRate, onFail, onDone);
  }
  try {
    let p = players.get(mod);
    if (!p) {
      p = createAudioPlayer(mod);
      players.set(mod, p);
    }
    playNativePlayer(p, playbackRate, onDone);
    return true;
  } catch {
    // The native player failed: let the caller fall back to the phone voice.
    return false;
  }
}
