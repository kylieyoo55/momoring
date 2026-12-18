// Short sound effects for answers and results. Turned on or off in Profile → Sound effects (State.sound).
import { type AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const FILES = {
  click: require('../assets/sfx/click-quiet.wav'),
  correct: require('../assets/sfx/correct.wav'),
  wrong: require('../assets/sfx/wrong.wav'),
  complete: require('../assets/sfx/complete.wav'),
  perfect: require('../assets/sfx/perfect.wav'),
  fail: require('../assets/sfx/fail.wav'),
};
export type Sfx = keyof typeof FILES;

const players: Partial<Record<Sfx, AudioPlayer>> = {};
let ready = false;

/**
 * Play sound even with the iPhone silent switch on, and don't stop the learner's music.
 * Speech (expo-speech) shares this audio session, so it must run before the first word is spoken too:
 * otherwise words read before the first sound effect are muted by the silent switch.
 */
export function initAudio() {
  if (ready) return;
  ready = true;
  setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch((e) => {
    if (__DEV__) console.warn('[sfx] audio mode:', (e as Error).message);
  });
}

function player(k: Sfx): AudioPlayer {
  initAudio();
  return (players[k] ??= createAudioPlayer(FILES[k]));
}

/** Plays a sound from the start. Does nothing when sound is off or the platform refuses to play. */
export function playSfx(k: Sfx, on: boolean) {
  if (!on) return;
  try {
    const p = player(k);
    // Rewind and play in the same tick: waiting for seekTo first loses the tap that browsers
    // (iOS Safari above all) require before audio may play, and a seek on a player that is
    // still loading may never settle.
    p.seekTo(0).catch(() => {});
    p.play();
  } catch (e) {
    // Sound is a nice-to-have: never let it break a lesson.
    if (__DEV__) console.warn('[sfx] play failed:', (e as Error).message);
  }
}

/** Loads the files ahead of time so the first answer isn't silent. */
export function preloadSfx() {
  (Object.keys(FILES) as Sfx[]).forEach((k) => {
    try { player(k); } catch (e) { if (__DEV__) console.warn('[sfx] load failed:', k, (e as Error).message); }
  });
}
