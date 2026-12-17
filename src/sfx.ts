// Short sound effects for answers and results. Turned on or off in Profile → Sound effects (State.sound).
import { type AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const FILES = {
  correct: require('../assets/sfx/correct.wav'),
  wrong: require('../assets/sfx/wrong.wav'),
  complete: require('../assets/sfx/complete.wav'),
  perfect: require('../assets/sfx/perfect.wav'),
  fail: require('../assets/sfx/fail.wav'),
};
export type Sfx = keyof typeof FILES;

const players: Partial<Record<Sfx, AudioPlayer>> = {};
let ready = false;

function player(k: Sfx): AudioPlayer {
  if (!ready) {
    ready = true;
    // Play even with the iPhone silent switch on, and don't stop the learner's music.
    setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch(() => {});
  }
  return (players[k] ??= createAudioPlayer(FILES[k]));
}

/** Plays a sound from the start. Does nothing when sound is off or the platform refuses to play. */
export function playSfx(k: Sfx, on: boolean) {
  if (!on) return;
  try {
    const p = player(k);
    p.seekTo(0).then(() => p.play(), () => p.play());
  } catch {
    // Sound is a nice-to-have: never let it break a lesson.
  }
}

/** Loads the files ahead of time so the first answer isn't silent. */
export function preloadSfx() {
  (Object.keys(FILES) as Sfx[]).forEach((k) => { try { player(k); } catch { /* ignore */ } });
}
