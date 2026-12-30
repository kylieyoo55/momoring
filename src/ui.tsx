import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Image, ImageStyle, Platform, Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IMG, ImgKey } from './images';
import { annotateZhRuns } from './readings';
import { initAudio, playSfx } from './sfx';
import { cancelGoogleTts, googleTtsOn, speakGoogle, type Voice } from './googleTts';
import { hasClip, playClip, stopIdClip } from './idAudio';
import { useStore } from './store';
import { C, CANDY, R, examChip, shadow } from './theme';

/* ---------- voice: always pick a voice that really speaks the target language ---------- */
type Toast = (msg: string) => void;
let toastFn: Toast = () => {};
export const setToast = (fn: Toast) => { toastFn = fn; };
export const showToast: Toast = (msg) => { toastFn(msg); };
const LANG_NAME: Record<string, string> = { zh: 'Chinese', ja: 'Japanese', tr: 'Turkish', id: 'Indonesian', en: 'English' };
const warned: Record<string, boolean> = {};

function webVoice(lang: string, localOnly = false): SpeechSynthesisVoice | null {
  const ss = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  if (!ss) return null;
  const want = lang.toLowerCase();
  const base = want.slice(0, 2);
  const vs = ss.getVoices().filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith(base) && (!localOnly || v.localService),
  );
  if (!vs.length) return null;
  const score = (v: SpeechSynthesisVoice) =>
    (v.lang.toLowerCase().replace('_', '-') === want ? 4 : 0) + (/natural|online|neural|google/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
  return vs.sort((a, b) => score(b) - score(a))[0];
}

const warnMissing = (lang: string) => {
  const base = lang.slice(0, 2);
  if (warned[base]) return;
  warned[base] = true;
  const name = LANG_NAME[base] ?? lang;
  toastFn(Platform.OS === 'web'
    ? `No ${name} voice is installed in this browser, so some audio may not play. Try Chrome, Edge or Safari, or add the ${name} voice in your phone's settings.`
    : Platform.OS === 'ios'
      ? `Your iPhone has no ${name} voice yet. Add one in Settings › Accessibility › Spoken Content › Voices › ${name}.`
      : `Your phone has no ${name} voice yet. Add one in Settings › Text-to-speech › Speech Services by Google › Install voice data › ${name}.`);
};

/* web: phones (iOS Safari, Android Chrome) are much stricter than desktop browsers */
let webUtter: SpeechSynthesisUtterance | null = null; // keep a reference: Chrome drops speech whose utterance was garbage-collected
let webSpeechSeq = 0;
if (Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis) {
  const ss = window.speechSynthesis;
  ss.getVoices(); // starts loading the voice list early, so it's ready by the first word
  ss.addEventListener?.('voiceschanged', () => ss.getVoices());
  // iOS Safari only allows speech that starts inside a tap. Speaking an empty line on the first tap
  // unlocks it, so later words (like the one read out when a flashcard opens) play too.
  const unlock = () => {
    window.removeEventListener('click', unlock, true);
    window.removeEventListener('touchend', unlock, true);
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; ss.speak(u); } catch { /* ignore */ }
  };
  window.addEventListener('click', unlock, true);
  window.addEventListener('touchend', unlock, true);
}

function sayWeb(text: string, lang: string, rate = 0.85, pitch = 1, onDone?: () => void, retryLocal = false) {
  const ss = window.speechSynthesis;
  if (!ss) { onDone?.(); return; }
  const seq = ++webSpeechSeq;
  // Speak right away, without waiting for the voice list: waiting moves the call out of the tap,
  // which phones then block. With no voice picked, the browser chooses one by u.lang.
  const allVoices = ss.getVoices();
  const v = allVoices.length ? webVoice(lang, retryLocal) : null;
  if (!retryLocal && allVoices.length && !v) warnMissing(lang);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = v?.lang ?? lang;
  if (v) u.voice = v;
  u.rate = rate;
  u.pitch = pitch;
  u.onend = () => { if (seq === webSpeechSeq) onDone?.(); };
  u.onerror = (e) => {
    if (seq !== webSpeechSeq) return;
    if (e.error === 'canceled' || e.error === 'interrupted') return;
    if (!retryLocal && v) {
      sayWeb(text, lang, rate, pitch, onDone, true);
      return;
    }
    if (e.error === 'language-unavailable' || e.error === 'voice-unavailable' || e.error === 'synthesis-unavailable') warnMissing(lang);
    onDone?.();
  };
  webUtter = u;
  ss.resume(); // Safari and Chrome on phones sometimes get stuck "paused" and stay silent
  if (ss.speaking || ss.pending) {
    // Android Chrome drops a line spoken in the same moment as cancel(): give it a beat.
    ss.cancel();
    setTimeout(() => { if (webUtter === u && seq === webSpeechSeq) ss.speak(u); }, 80);
  } else {
    ss.speak(u);
  }
}

/* native (iOS / Android app) */
let nativeVoices: Speech.Voice[] | null = null;
let nativeSeq = 0;

function sayNative(text: string, lang: string, rate = 0.85, pitch = 1, onDone?: () => void) {
  initAudio(); // let speech play with the silent switch on, from the very first word
  const want = lang.toLowerCase();
  const base = want.slice(0, 2);
  const seq = ++nativeSeq;
  const go = () => {
    if (seq !== nativeSeq) return; // a newer word was asked for meanwhile
    const same = (nativeVoices ?? []).filter((x) => x.language.toLowerCase().replace('_', '-').startsWith(base));
    if (nativeVoices && nativeVoices.length && !same.length) warnMissing(lang);
    // Android: let the speech engine pick its own voice for the language. The first voice in the list
    // is often a network-only or not-downloaded one, which stays silent.
    // iOS: prefer an Enhanced voice of the exact locale, else let iOS choose by language.
    const exact = same.filter((x) => x.language.toLowerCase().replace('_', '-') === want);
    const voice = Platform.OS === 'ios' ? (exact.find((x) => x.quality === Speech.VoiceQuality.Enhanced) ?? exact[0])?.identifier : undefined;
    Speech.speak(text, { language: lang, voice, rate, pitch, onDone, onError: () => { warnMissing(lang); onDone?.(); } });
  };
  const start = () => Speech.isSpeakingAsync().then((busy) => {
    if (!busy) return go();
    // Speaking right after stop() can swallow the new line (iOS): wait for the stop to settle.
    Speech.stop().finally(() => setTimeout(go, 60));
  }).catch(go);
  if (nativeVoices) start();
  else Speech.getAvailableVoicesAsync().then((vs) => { nativeVoices = vs; }).catch(() => { nativeVoices = []; }).finally(start);
}

/** Falls back to bundled clip (if any) or device speech synthesis. */
const sayDevice = (text: string, lang: string, rate: number, pitch = 1, onDone?: () => void) => {
  const clipRate = rate <= 0.75 ? 0.7 : 1;
  const fallbackSpeech = () => (Platform.OS === 'web' ? sayWeb(text, lang, rate, pitch, onDone) : sayNative(text, lang, rate, pitch, onDone));
  if (pitch === 1 && playClip(lang, text, fallbackSpeech, onDone, clipRate)) return;
  fallbackSpeech();
};

/** The phone has one voice per language: a different pitch stands in for each speaker. */
const PITCH: Record<Voice, number> = { f1: 1.05, f2: 1.22, f3: 1.12, f4: 0.94, m1: 0.78, m2: 0.68, m3: 0.56 };

/** Bundled clips play synchronously first (instant inside tap gestures); otherwise Google TTS -> device speech. */
export const say = (text: string, lang: string, rate = 0.85, who: Voice | boolean = false, onDone?: () => void, audioStoragePath?: string) => {
  if (!text.trim()) { onDone?.(); return; }
  stopAllSpeech();
  const voice = who === true ? 'm1' : who || undefined; // true = the learner's own lines in chats
  const pitch = voice ? PITCH[voice] : 1;
  const fallbackSpeech = () => (Platform.OS === 'web' ? sayWeb(text, lang, rate, pitch, onDone) : sayNative(text, lang, rate, pitch, onDone));
  if (!audioStoragePath && pitch === 1 && hasClip(lang, text)) {
    const clipRate = rate <= 0.75 ? 0.7 : 1;
    const onClipFail = () => {
      if (googleTtsOn) speakGoogle(text, lang, rate, fallbackSpeech, voice, onDone, audioStoragePath);
      else fallbackSpeech();
    };
    if (playClip(lang, text, onClipFail, onDone, clipRate)) return;
  }
  if (googleTtsOn) {
    speakGoogle(text, lang, rate, () => sayDevice(text, lang, rate, pitch, onDone), voice, onDone, audioStoragePath);
    return;
  }
  sayDevice(text, lang, rate, pitch, onDone);
};

/** Stops any speech or recorded clip still playing, e.g. when the screen changes. */
export function stopAllSpeech() {
  nativeSeq++; // cancel a native speech that is waiting to start
  webSpeechSeq++;
  cancelGoogleTts();
  stopIdClip();
  if (Platform.OS === 'web') {
    const ss = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
    if (ss && (ss.speaking || ss.pending)) ss.cancel();
  } else {
    Speech.stop().catch(() => {});
  }
}

/** Renders mixed explanation text with inline pinyin right next to any Chinese characters when `showPinyin` is on. */
export function ZhAnnotatedText({
  text,
  showPinyin,
  style,
  pinyinStyle,
}: {
  text: string;
  showPinyin: boolean;
  style?: StyleProp<TextStyle>;
  pinyinStyle?: StyleProp<TextStyle>;
}) {
  if (!showPinyin) return <Text style={style}>{text}</Text>;
  const segs = annotateZhRuns(text);
  return (
    <Text style={style}>
      {segs.map((seg, i) =>
        seg.pinyin ? (
          <React.Fragment key={i}>
            {seg.text}
            <Text style={[{ color: C.coralText, fontWeight: '600' }, pinyinStyle]}> ({seg.pinyin})</Text>
          </React.Fragment>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        ),
      )}
    </Text>
  );
}

/** Small banner for one-off notices (e.g. a missing voice). */
export function ToastHost() {
  const [msg, setMsg] = React.useState('');
  const ins = useSafeAreaInsets();
  useEffect(() => {
    setToast((m) => { setMsg(m); setTimeout(() => setMsg(''), 6000); });
    return () => setToast(() => {});
  }, []);
  if (!msg) return null;
  return (
    <Pressable onPress={() => setMsg('')} style={{ position: 'absolute', left: 14, right: 14, top: ins.top + 10, zIndex: 99, backgroundColor: '#2A211F', borderRadius: 14, padding: 12 }}>
      <Text style={{ color: '#fff', fontSize: 13.5, lineHeight: 19 }}>{msg}</Text>
    </Pressable>
  );
}

/* ---------- layout ---------- */
export function Screen({ children, style, top = true }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; top?: boolean }) {
  const ins = useSafeAreaInsets();
  return (
    <LinearGradient colors={[C.bgTop, C.bg, C.bgBottom]} style={[{ flex: 1, paddingTop: top ? ins.top : 0 }, style]}>
      {children}
    </LinearGradient>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[st.card, style]}>{children}</View>;
}

/* ---------- images ---------- */
export function Img({ k, width, style, radius = 0, fit = 'cover' }: { k: ImgKey; width: number | `${number}%`; style?: StyleProp<ImageStyle>; radius?: number; fit?: 'cover' | 'contain' }) {
  const size = typeof width === 'number' ? { width, height: width / IMG[k].ar } : { width, aspectRatio: IMG[k].ar };
  return <Image source={IMG[k].src} style={[size, { borderRadius: radius }, style]} resizeMode={fit} />;
}

/** Mascot with the gentle looping "idle" bob used across the showcase. */
export function Mascot({ k, width, style, radius = 0, bob = true, fit = 'cover' }: { k: ImgKey; width: number | `${number}%`; style?: StyleProp<ViewStyle>; radius?: number; bob?: boolean; fit?: 'cover' | 'contain' }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!bob) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob, v]);
  const translateY = v.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.006] });
  return (
    <Animated.View style={[{ transform: [{ translateY }, { scale }] }, style]}>
      <Img k={k} width={width} radius={radius} fit={fit} />
    </Animated.View>
  );
}

/**
 * The whole celebration picture across the top of the screen (no card or box), never cropped
 * except to respect maxH, fading into the page colour at the bottom.
 */
export function FullMascot({ k, maxH }: { k: ImgKey; maxH?: number }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: Platform.OS !== 'web' }),
        Animated.timing(v, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: Platform.OS !== 'web' }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  // a clear, slow breathe: the picture grows 8% and settles back, zooming inside its frame
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });
  return (
    <View style={{ width: '100%', aspectRatio: IMG[k].ar, maxHeight: maxH, overflow: 'hidden', backgroundColor: C.bg }} pointerEvents="none">
      <Animated.Image source={IMG[k].src} resizeMode="cover" style={{ width: '100%', height: '100%', transform: [{ scale }] }} />
      <LinearGradient colors={['rgba(253,241,235,0)', C.bg]} locations={[0.66, 1]} style={StyleSheet.absoluteFill} />
    </View>
  );
}

/* ---------- buttons ---------- */
function usePress() {
  const [sc] = useState(() => new Animated.Value(1));
  const to = (x: number) => Animated.spring(sc, { toValue: x, useNativeDriver: true, speed: 38, bounciness: 12 }).start();
  return { sc, onPressIn: () => to(0.95), onPressOut: () => to(1) };
}

/** Wraps a button's handler with the click sound (follows the sound setting). */
function useClick(onPress?: () => void) {
  const { s } = useStore();
  return () => { playSfx('click', s.sound); onPress?.(); };
}

export function CTA({ label, onPress, disabled, arrow = true, icon, style }: { label: string; onPress: () => void; disabled?: boolean; arrow?: boolean; icon?: keyof typeof Ionicons.glyphMap; style?: StyleProp<ViewStyle> }) {
  const p = usePress();
  const click = useClick(onPress);
  return (
    <Animated.View style={[{ transform: [{ scale: p.sc }], opacity: disabled ? 0.5 : 1 }, style]}>
      <Pressable onPress={disabled ? undefined : click} onPressIn={p.onPressIn} onPressOut={p.onPressOut}>
        <View style={[{ borderRadius: R.btn, backgroundColor: '#D44862', paddingBottom: 5 }, shadow]}>
          <LinearGradient colors={['#FFA366', '#FF6B7F']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={st.cta}>
            <View pointerEvents="none" style={{ position: 'absolute', top: 4, left: 22, right: 22, height: 7, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.28)' }} />
            <Text style={st.ctaTxt}>{label}</Text>
            {icon ? <Ionicons name={icon} size={19} color="#fff" style={{ marginLeft: 8 }} /> : arrow ? <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 8 }} /> : null}
          </LinearGradient>
        </View>
      </Pressable>
    </Animated.View>
  );
}

/** Flat salmon "Continue →" used on the onboarding screens. */
export function FlatCTA({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const p = usePress();
  const click = useClick(onPress);
  return (
    <Animated.View style={{ transform: [{ scale: p.sc }], opacity: disabled ? 0.5 : 1 }}>
      <Pressable onPress={disabled ? undefined : click} onPressIn={p.onPressIn} onPressOut={p.onPressOut} style={st.flat}>
        <Text style={st.ctaTxt}>{label}</Text>
        <Ionicons name="arrow-forward" size={19} color="#fff" style={{ marginLeft: 8 }} />
      </Pressable>
    </Animated.View>
  );
}

export function Tap({ children, onPress, style }: { children: React.ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle> }) {
  const p = usePress();
  const click = useClick(onPress);
  return (
    <Animated.View style={[{ transform: [{ scale: p.sc }] }, style]}>
      <Pressable onPress={click} onPressIn={p.onPressIn} onPressOut={p.onPressOut}>
        {children}
      </Pressable>
    </Animated.View>
  );
}

export function RoundIcon({ name, onPress, size = 40, color = C.text, bg = '#fff' }: { name: keyof typeof Ionicons.glyphMap; onPress?: () => void; size?: number; color?: string; bg?: string }) {
  return (
    <Pressable onPress={onPress} style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, borderWidth: 1.5, borderColor: '#F2DFD7', borderBottomWidth: 3.5, borderBottomColor: '#E3C9BE', alignItems: 'center', justifyContent: 'center' }, shadow]}>
      <Ionicons name={name} size={size * 0.5} color={color} />
    </Pressable>
  );
}

/* ---------- small pieces ---------- */
export function Progress({ value, height = 12, track = C.track, style }: { value: number; height?: number; track?: string; style?: StyleProp<ViewStyle> }) {
  const [w] = useState(() => new Animated.Value(value));
  useEffect(() => {
    Animated.timing(w, { toValue: value, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [value, w]);
  return (
    <View style={[{ height, borderRadius: height, backgroundColor: track, borderWidth: 1, borderColor: '#EADAD3', overflow: 'hidden' }, style]}>
      <Animated.View style={{ height: '100%', width: w.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }}>
        <LinearGradient colors={['#FFB75E', '#FF786B', '#FF5C8D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ flex: 1, borderRadius: height }}>
          <View pointerEvents="none" style={{ position: 'absolute', top: 2, left: 4, right: 4, height: 3.5, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.42)' }} />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

export function ExamChip({ label, color, active, onPress }: { label: string; color: string; active?: boolean; onPress?: () => void }) {
  const c = examChip[color] ?? examChip.coral;
  return (
    <Pressable onPress={onPress} style={{ backgroundColor: c.bg, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 4, marginRight: 6, marginTop: 6, borderWidth: 1.5, borderColor: active ? c.fg : 'transparent' }}>
      <Text style={{ color: c.fg, fontSize: 12.5, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function Hearts({ n, label }: { n: number; label?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Ionicons name="heart" size={17} color={C.heart} />
      <Text style={{ marginLeft: 4, fontSize: 14.5, color: label ? C.text : C.heart, fontWeight: label ? '500' : '700' }}>{label ? `${n} ${label}` : n}</Text>
    </View>
  );
}

/** Numbered answer row (idle / correct / wrong). */
export function Option({ n, title, sub, state = 'idle', onPress, right, tag }: { n: number; title: string; sub?: string; state?: 'idle' | 'correct' | 'wrong' | 'dim'; onPress?: () => void; right?: React.ReactNode; tag?: string }) {
  const correct = state === 'correct';
  const wrong = state === 'wrong';
  const badge = CANDY[(Math.max(1, n) - 1) % CANDY.length];
  return (
    <Tap onPress={onPress} style={{ marginBottom: 10 }}>
      <View style={[
        st.opt,
        correct && { backgroundColor: '#E8FAEF', borderColor: '#58C984', borderBottomColor: '#35A663' },
        wrong && { backgroundColor: '#FFF0F0', borderColor: '#F79D96', borderBottomColor: '#E56B62' },
        state === 'dim' && { opacity: 0.58 },
      ]}>
        <View style={[
          st.num,
          !correct && !wrong && { backgroundColor: badge.bg, borderColor: badge.border },
          correct && { backgroundColor: C.green, borderColor: C.green },
          wrong && { backgroundColor: C.coral, borderColor: C.coral },
        ]}>
          <Text style={{ color: correct || wrong ? '#fff' : badge.fg, fontWeight: '800', fontSize: 13 }}>{n}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: C.text }}>{title}</Text>
          {sub ? <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{sub}</Text> : null}
        </View>
        {tag && correct ? <Text style={{ color: C.green, fontWeight: '700', fontSize: 13.5, marginRight: 8 }}>{tag}</Text> : null}
        {correct ? <Ionicons name="checkmark-circle" size={23} color={C.green} /> : wrong ? <Ionicons name="close-circle" size={23} color={C.coral} /> : right}
      </View>
    </Tap>
  );
}

/** Word block used by the sentence builder. */
/** A word block. `sub` is a small reading (pinyin) shown above the text. */
export function Block({ text, sub, onPress, used, filled, big }: { text: string; sub?: string; onPress?: () => void; used?: boolean; filled?: boolean; big?: boolean }) {
  return (
    <Tap onPress={used ? undefined : onPress} style={{ marginRight: 8, marginBottom: 8 }}>
      <View style={[st.block, big && { minWidth: 44, paddingVertical: 9 }, filled && { backgroundColor: '#FCDCD5', borderColor: '#F6AFA3', borderBottomColor: '#E58A7D' }, used && { backgroundColor: '#F4EEEC', borderColor: '#F4EEEC', borderBottomColor: '#F4EEEC' }]}>
        {sub ? <Text style={{ fontSize: 11.5, color: used ? 'transparent' : C.sub, textAlign: 'center', marginBottom: 1 }}>{sub}</Text> : null}
        <Text style={{ fontSize: big ? 20 : 17, color: used ? 'transparent' : filled ? C.coralText : C.text, fontWeight: '700', textAlign: 'center' }}>{text}</Text>
      </View>
    </Tap>
  );
}

/** Pink waveform bars; they pulse while `active`. */
export function Wave({ active, flip }: { active?: boolean; flip?: boolean }) {
  const hs = [4, 6, 9, 5, 14, 22, 12, 30, 18, 26, 10, 16, 8, 6, 4];
  const bars = flip ? [...hs].reverse() : hs;
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!active) { v.setValue(0); return; }
    const l = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]));
    l.start();
    return () => l.stop();
  }, [active, v]);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', height: 40 }}>
      {bars.map((h, i) => (
        <Animated.View key={i} style={{ width: 2.5, marginHorizontal: 1.6, height: h, borderRadius: 2, backgroundColor: i % 3 === 0 ? '#F7B1A8' : '#F38A86',
          transform: [{ scaleY: v.interpolate({ inputRange: [0, 1], outputRange: [1, i % 2 ? 1.6 : 0.6] }) }] }} />
      ))}
    </View>
  );
}

/** Big coral round button with an expanding ring (Tap to listen / Tap to speak). */
export function BigRound({ icon, onPress, active, size = 74 }: { icon: keyof typeof Ionicons.glyphMap; onPress: () => void; active?: boolean; size?: number }) {
  const [ring] = useState(() => new Animated.Value(0));
  const click = useClick(onPress);
  const silentIcon = icon === 'volume-high' || icon === 'play' || icon === 'mic';
  useEffect(() => {
    const l = Animated.loop(Animated.timing(ring, { toValue: 1, duration: active ? 900 : 1800, useNativeDriver: true }));
    l.start();
    return () => l.stop();
  }, [active, ring]);
  return (
    <Pressable onPress={silentIcon ? onPress : click} style={{ width: size + 24, height: size + 24, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ position: 'absolute', width: size, height: size, borderRadius: size, backgroundColor: '#F7867D',
        opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] }), transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.45] }) }] }} />
      <LinearGradient colors={['#FF9C7A', '#F0535A']} style={[{ width: size, height: size, borderRadius: size, borderWidth: 3, borderColor: 'rgba(255,255,255,0.45)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, shadow, { shadowOpacity: 0.3 }]}>
        <View pointerEvents="none" style={{ position: 'absolute', top: size * 0.14, left: size * 0.24, width: size * 0.28, height: size * 0.13, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.34)', transform: [{ rotate: '-22deg' }] }} />
        <Ionicons name={icon} size={size * 0.46} color="#fff" style={icon === 'play' ? { marginLeft: 4 } : undefined} />
      </LinearGradient>
    </Pressable>
  );
}

export function SpeakerBtn({ onPress, size = 30 }: { onPress: () => void; size?: number }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} style={{ width: size, height: size, borderRadius: size, backgroundColor: '#FFF0E4', borderWidth: 1.5, borderColor: '#FFD1B3', borderBottomWidth: 3.5, borderBottomColor: '#F2A875', alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name="volume-high" size={size * 0.54} color={C.orange} />
    </Pressable>
  );
}

export const st = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: R.card, borderWidth: 1.5, borderColor: '#F3DFD6', borderBottomWidth: 4, borderBottomColor: '#EAD0C4', ...shadow },
  cta: { height: 54, borderRadius: R.btn, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  flat: { height: 54, borderRadius: 22, backgroundColor: C.salmon, borderBottomWidth: 5, borderBottomColor: '#D45A52', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  ctaTxt: { color: '#fff', fontSize: 18, fontWeight: '800' },
  opt: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: '#F2DFD7', borderBottomWidth: 4.5, borderBottomColor: '#E6CCC0', paddingVertical: 13, paddingHorizontal: 14 },
  num: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, borderColor: C.line, backgroundColor: '#F7F2F0', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  block: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#EAD9D1', borderBottomWidth: 4, borderBottomColor: '#DBC3B8', borderRadius: 15, paddingHorizontal: 12, paddingVertical: 7, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  h1: { fontSize: 26, fontWeight: '800', color: C.text, textAlign: 'center' },
  h1sub: { fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 6 },
});
