// Plays the recorded Indonesian clip for a line of text, if one exists. Returns false when there is none,
// so the caller can fall back to the phone's voice.
import { Platform } from 'react-native';
import { Asset } from 'expo-asset';
import { type AudioPlayer, createAudioPlayer } from 'expo-audio';
import { ID_CLIPS } from './idClips';
import { JA_CLIPS } from './jaClips';
import { initAudio } from './sfx';

const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

const toMap = (clips: Record<string, number>) => {
  const m = new Map<string, number>();
  for (const [text, mod] of Object.entries(clips)) m.set(norm(text), mod);
  return m;
};
/* Recorded clips per language. A language with no clips falls back to the phone voice. */
const LOOKUP: Record<string, Map<string, number>> = { 'id-ID': toMap(ID_CLIPS), 'ja-JP': toMap(JA_CLIPS) };

/* Native (iOS/Android app): one player per clip. */
const players = new Map<number | string, AudioPlayer>();

/* Web (Safari, Chrome on a phone): iOS only lets an <audio> element play after a tap, and a
   new element is blocked again. So one shared element is unlocked on the first tap, then reused
   for every clip, including clips that start when a card opens. */
const SILENT_WAV = 'data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
let webEl: HTMLAudioElement | null = null;
if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof Audio !== 'undefined') {
  webEl = new Audio();
  webEl.preload = 'auto';
  const unlock = () => {
    window.removeEventListener('pointerdown', unlock, true);
    window.removeEventListener('touchend', unlock, true);
    if (!webEl) return;
    webEl.src = SILENT_WAV;
    webEl.play().catch(() => {});
  };
  window.addEventListener('pointerdown', unlock, true);
  window.addEventListener('touchend', unlock, true);
}

// onFail runs when the browser refuses to play, so the caller can fall back to the phone voice.
/** Stops whatever clip is playing. */
const extra = new Set<AudioPlayer>(); // players made elsewhere (bare syllables) that stopIdClip must also stop
export const registerPlayer = (p: AudioPlayer) => { extra.add(p); };
export function stopIdClip() {
  if (webEl) { webEl.onended = null; webEl.onerror = null; webEl.pause(); }
  for (const p of players.values()) p.pause();
  for (const p of extra) { try { p.pause(); } catch { /* already released */ } }
}

/** Plays a downloaded audio file or blob URL (Google Text-to-Speech). Returns false when it can't start. */
export function playUri(uri: string, onDone?: () => void, playbackRate = 1): boolean {
  initAudio();
  if (Platform.OS === 'web') {
    if (!webEl) return false;
    webEl.onended = null;
    webEl.onerror = null;
    webEl.pause();
    webEl.src = uri;
    webEl.playbackRate = playbackRate;
    webEl.currentTime = 0;
    webEl.onended = () => { if (webEl) webEl.onended = null; onDone?.(); };
    webEl.onerror = () => { if (webEl) webEl.onerror = null; onDone?.(); };
    webEl.play().catch(() => { if (webEl) { webEl.onended = null; webEl.onerror = null; } onDone?.(); });
    return true;
  }
  try {
    let p = players.get(uri);
    if (!p) { p = createAudioPlayer({ uri }); players.set(uri, p); }
    p.seekTo(0).catch(() => {});
    try { p.setPlaybackRate(playbackRate); } catch { /* ignore */ }
    p.play();
    return true;
  } catch {
    return false;
  }
}

/** Plays a recorded clip (supports 0.7x slow playbackRate without extra API calls). */
export function playClip(lang: string, text: string, onFail: () => void, onDone?: () => void, playbackRate = 1): boolean {
  const mod = LOOKUP[lang]?.get(norm(text));
  if (mod === undefined) return false;
  initAudio();
  if (Platform.OS === 'web') {
    if (!webEl) return false;
    webEl.onended = null;
    webEl.onerror = null;
    webEl.pause();
    webEl.src = Asset.fromModule(mod).uri;
    webEl.playbackRate = playbackRate;
    webEl.currentTime = 0;
    webEl.onended = () => { if (webEl) webEl.onended = null; onDone?.(); };
    webEl.play().catch(() => { if (webEl) webEl.onended = null; onFail(); });
    return true;
  }
  try {
    let p = players.get(mod);
    if (!p) {
      p = createAudioPlayer(mod);
      players.set(mod, p);
    }
    p.seekTo(0).catch(() => {});
    try { p.setPlaybackRate(playbackRate); } catch { /* ignore */ }
    p.play();
    return true;
  } catch {
    // The native player failed: let the caller fall back to the phone voice.
    return false;
  }
}
