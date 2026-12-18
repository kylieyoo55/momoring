// Plays the recorded Indonesian clip for a line of text, if one exists. Returns false when there is none,
// so the caller can fall back to the phone's voice.
import { type AudioPlayer, createAudioPlayer } from 'expo-audio';
import { ID_CLIPS } from './idClips';
import { initAudio } from './sfx';

const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

const byText = new Map<string, number>();
for (const [text, mod] of Object.entries(ID_CLIPS)) byText.set(norm(text), mod);

const players = new Map<number, AudioPlayer>();

export function playIdClip(text: string): boolean {
  const mod = byText.get(norm(text));
  if (mod === undefined) return false;
  initAudio();
  let p = players.get(mod);
  if (!p) {
    p = createAudioPlayer(mod);
    players.set(mod, p);
  }
  p.seekTo(0);
  p.play();
  return true;
}
