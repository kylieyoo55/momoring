// Course screens: the 104-week map, one study day (all quiz types from the curriculum JSON),
// and the skip test that opens later units. No speech recognition anywhere: listening,
// reading, tapping and self-rated shadowing (max 10 sentences a day).
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Animated, Easing, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cefrByBand, cefrForExamLabel } from '../certificates';
import { G, LANGS, NL, TL } from '../content';
import { Checkpoint, checkpointById, MissionChoice, MissionLine, PDay, PMission, Pack, Quiz, Tok, tokSpeech, wordSpeech, bandWeeksOf, chapterOf, checkpointsFor, courseState, daysOfWeek, dayTitle, EXAM_TRACK, examItems, examMap, ExamTL, hasExamMap, HskChapter, itemsForWeeks, packOf, totalWeeksOf, weekTheme } from '../daily';
import { isOpen } from '../course';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { bandLabel } from '../placement';
import { nextStreak, todayStr, useCourseProgress, useStore } from '../store';
import { playSfx } from '../sfx';
import { C, shadow } from '../theme';
import { BigRound, CTA, Card, FullMascot, Img, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, Wave, say, stopAllSpeech } from '../ui';
import { shuffle } from './Onboarding';
import { SYL_AUDIO } from '../packs/sylAudio';
import { createAudioPlayer } from 'expo-audio';
import type { Voice } from '../googleTts';
import { toRomaji } from '../romaji';
import { registerPlayer } from '../idAudio';
import { KanaCourseSection, KanaCurrentRoad, lettersFirst } from './Kana';

/** A bare syllable: the recorded file when we have it, otherwise the device voice reading a character. */
export function playSyl(p: Pack, pinyin: string, rate?: number) {
  const file = SYL_AUDIO[pinyin];
  if (file && !rate) { try { const pl = createAudioPlayer(file); registerPlayer(pl); pl.play(); return; } catch { /* fall back */ } }
  if (p.syl[pinyin]) say(p.syl[pinyin], TTS(p), rate);
}

/** The voice of the course the pack belongs to. */
const TTS = (p: Pack) => LANGS[p.lang].tts;
const ko = (nl: NL) => nl === 'ko';
const stripTone = (p: string) => p.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');

/** On the web one Japanese font for kana and kanji; otherwise the browser mixes thin and bold letters. Phones pick their own. */
export const JA_FONT = Platform.OS === 'web' ? { fontFamily: '"Yu Gothic UI", "Hiragino Sans", "Noto Sans JP", sans-serif' } : null;

/* ---------- text with romanization underneath (always for zh / ja) ---------- */
function Han({ text, py, size = 24, tokens, center = true, color = C.text }: { text?: string; py?: string; size?: number; tokens?: Tok[]; center?: boolean; color?: string }) {
  if (tokens) {
    // Every word is a column of fixed rows, so words and readings stay on straight lines: kana over a kanji word (Japanese), the word, romanization.
    const cols = tokens.map((t) => {
      const [, word, mark] = /^(.*?)([、。，．！？!?…」』]*)$/.exec(t.t)!;
      const kana = /^([\u3040-\u30ff]+) (.+)$/.exec(t.p);
      return { word: word || t.t, mark: word ? mark : '', over: kana?.[1] ?? '', under: kana?.[2] ?? t.p };
    });
    const small = Math.max(11, Math.round(size * 0.5)), tiny = Math.max(10, Math.round(size * 0.45)), kanaRow = cols.some((c) => c.over);
    const big = { fontSize: size, lineHeight: Math.round(size * 1.4), fontWeight: '700', color, ...(tokens.some((t) => /[\u3040-\u30ff]/.test(t.t)) ? JA_FONT : null) } as const;
  return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start', alignItems: 'flex-start', columnGap: Math.round(size * 0.35), rowGap: 6 }}>
        {cols.map((c, i) => (
          <View key={i} style={{ flexDirection: 'row' }}>
            <View style={{ alignItems: 'center' }}>
              {kanaRow ? <Text numberOfLines={1} style={{ fontSize: tiny, lineHeight: tiny + 3, height: tiny + 3, color: C.coralText }}>{c.over}</Text> : null}
              <Text style={big}>{c.word}</Text>
              <Text numberOfLines={1} style={{ fontSize: small, lineHeight: small + 5, height: small + 5, color: C.sub }}>{c.under}</Text>
            </View>
            {c.mark ? <Text style={[big, { marginTop: kanaRow ? tiny + 3 : 0 }]}>{c.mark}</Text> : null}
          </View>
        ))}
      </View>
    );
  }
  return (
    <View style={{ alignItems: center ? 'center' : 'flex-start' }}>
      <Text style={{ fontSize: size, fontWeight: '700', color, textAlign: center ? 'center' : 'left' }}>{text}</Text>
      {py ? <Text style={{ fontSize: Math.max(12, size * 0.5), color: C.sub, marginTop: 2 }}>{py}</Text> : null}
    </View>
  );
}

export function Feedback({ ok, nl, answer }: { ok: boolean; nl: NL; answer?: string }) {
  return ok ? (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.greenBg, borderWidth: 1, borderColor: '#BFE8CD', borderRadius: 12, paddingVertical: 10, marginBottom: 10 }}>
      <Ionicons name="checkmark-circle" size={20} color={C.green} />
      <Text style={{ color: C.green, fontWeight: '600', fontSize: 15.5, marginLeft: 6 }}>{ko(nl) ? '정답!' : 'Correct!'}</Text>
    </View>
  ) : (
    <View style={{ backgroundColor: '#FFF0EE', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10 }}>
      <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 14.5, textAlign: 'center' }}>{ko(nl) ? '정답: ' : 'Answer: '}{answer}</Text>
    </View>
  );
}

/* ---------- one quiz from the curriculum JSON ---------- */
type QProps = { q: Quiz; p: Pack; nl: NL; locked: boolean; onAnswer: (ok: boolean, answer: string) => void };
type WOpt = { word?: string; hanzi?: string; pinyin?: string; image?: string; meaning?: G };
const TONES = (nl: NL) => [ko(nl) ? '1성  ˉ' : 'Tone 1  ˉ', ko(nl) ? '2성  ˊ' : 'Tone 2  ˊ', ko(nl) ? '3성  ˇ' : 'Tone 3  ˇ', ko(nl) ? '4성  ˋ' : 'Tone 4  ˋ', ko(nl) ? '경성 (가볍게)' : 'Neutral'];

function Prompt({ children, label }: { children?: React.ReactNode; label: string }) {
  return (
    <>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{label}</Text>
      <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>{children}</Card>
    </>
  );
}

function Choices({ opts, answer, locked, picked, onPick }: { opts: { title: string; sub?: string }[]; answer: number; locked: boolean; picked: number | null; onPick: (i: number) => void }) {
  return (
    <>
      {opts.map((o, i) => (
        <Option key={i} n={i + 1} title={o.title} sub={o.sub} onPress={locked ? undefined : () => onPick(i)}
          state={!locked ? 'idle' : i === answer ? 'correct' : i === picked ? 'wrong' : 'dim'} />
      ))}
    </>
  );
}

/** Tap blocks into order, then check (order_sentence, pinyin_dictation). */
function Builder({ blocks, answer, locked, onDone, nl, show }: { blocks: Tok[]; answer: string[]; locked: boolean; onDone: (ok: boolean) => void; nl: NL; show: (t: Tok) => React.ReactNode }) {
  const [order] = useState(() => shuffle(blocks.map((_, i) => i)));
  const [chosen, setChosen] = useState<number[]>([]);
  // Where the next block goes: a gap index in `chosen` (0 = before the first block). null = at the end.
  const [at, setAt] = useState<number | null>(null);
  const insertAt = (i: number) => {
    const pos = at ?? chosen.length;
    setChosen([...chosen.slice(0, pos), i, ...chosen.slice(pos)]);
    setAt(at === null ? null : pos + 1);
  };
  const removeAt = (k: number) => { setChosen(chosen.filter((_, x) => x !== k)); setAt(null); };
  // Thin tap target before each block and at the end; the coral bar shows where the next block will land.
  // A plain function, not a component: a component defined inside render remounts on every change.
  const gap = (k: number) => {
    const on = at === k || (at === null && k === chosen.length);
  return (
      <Pressable onPress={locked ? undefined : () => setAt(k === chosen.length ? null : k)} hitSlop={6} style={{ width: 10, height: 44, marginBottom: 8, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 3, height: 34, borderRadius: 2, backgroundColor: on && !locked ? C.coral : 'transparent' }} />
      </Pressable>
    );
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ minHeight: 64, borderBottomWidth: 1.5, borderColor: C.line, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', paddingBottom: 6, marginBottom: 14 }}>
        {chosen.map((i, k) => (
          <React.Fragment key={`${i}-${k}`}>
            {gap(k)}
            <Tap onPress={locked ? undefined : () => removeAt(k)} style={{ marginRight: 2, marginBottom: 8 }}><View style={{ backgroundColor: '#FCDCD5', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center' }}>{show(blocks[i])}</View></Tap>
          </React.Fragment>
        ))}
        {gap(chosen.length)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {order.map((i) => (
          <Tap key={i} onPress={locked || chosen.includes(i) ? undefined : () => insertAt(i)} style={{ marginRight: 8, marginBottom: 8 }}>
            <View style={{ backgroundColor: chosen.includes(i) ? '#F4EEEC' : '#fff', borderWidth: 1.5, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center', opacity: chosen.includes(i) ? 0.25 : 1 }}>{show(blocks[i])}</View>
          </Tap>
        ))}
      </View>
      <View style={{ flex: 1, minHeight: 16 }} />
      {!locked ? <CTA label={ko(nl) ? '확인' : 'Check'} arrow={false} disabled={chosen.length !== answer.length} onPress={() => onDone(chosen.map((i) => blocks[i].t).join('|') === answer.join('|'))} /> : null}
    </View>
  );
}

/** Plays a sound effect if the learner has sound effects on. */
function useSfx() {
  const { s } = useStore();
  return (k: Parameters<typeof playSfx>[0]) => playSfx(k, s.sound);
}

/** Smallest height of a matching card: enough for two lines of characters and their pinyin. */
const MIN_CARD = 92;

function MatchPairs({ q, p, nl, locked, onAnswer }: QProps) {
  const pairs = q.pairs as { word: string; hanzi: string; pinyin: string; meaning: G }[];
  const [right] = useState(() => shuffle(pairs.map((_, i) => i)));
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [miss, setMiss] = useState(0);
  const [bad, setBad] = useState<number | null>(null);
  const [area, setArea] = useState(0);
  const sfx = useSfx();
  const pickRight = (i: number) => {
    if (sel === null || locked) return;
    if (i === sel) {
      const m = [...matched, i];
      setMatched(m); setSel(null);
      if (m.length === pairs.length) onAnswer(miss <= 1, '');
    } else { sfx('wrong'); setMiss(miss + 1); setBad(i); setTimeout(() => setBad(null), 500); }
  };
  // The cards share the whole free height of the screen, so every card is as large as it can be.
  const n = pairs.length;
  const h = Math.max(MIN_CARD, Math.floor(area / n) - 10);
  const cell = (on: boolean, done: boolean, wrong: boolean): object => ({ backgroundColor: done ? C.greenBg : wrong ? '#FFF1EF' : on ? '#FCDCD5' : '#fff', borderWidth: 1.5, borderColor: done ? C.greenLine : on ? '#F6AFA3' : C.line, borderRadius: 18, paddingHorizontal: 10, marginBottom: 10, height: h, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', opacity: done ? 0.6 : 1 });
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 12, textAlign: 'center' }}>{ko(nl) ? '짝을 맞춰 보세요' : 'Match the pairs'}</Text>
      <View style={{ flex: 1, minHeight: n * (MIN_CARD + 10) }} onLayout={(e) => setArea(e.nativeEvent.layout.height)}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 6 }}>
            {pairs.map((x, i) => (
              <Tap key={i} onPress={matched.includes(i) ? undefined : () => setSel(i)}>
                <View style={cell(sel === i, matched.includes(i), false)}><Text style={{ textAlign: 'center', fontSize: 19, lineHeight: 26, color: C.text, fontWeight: '600' }}>{x.meaning[nl]}</Text></View>
              </Tap>
            ))}
          </View>
          <View style={{ flex: 1, marginLeft: 6 }}>
            {right.map((i) => (
              <Tap key={i} onPress={matched.includes(i) ? undefined : () => { pickRight(i); say(wordSpeech(p.lang, pairs[i].hanzi, pairs[i].pinyin), TTS(p)); }}>
                <View style={cell(false, matched.includes(i), bad === i)}><Han text={pairs[i].hanzi} py={pairs[i].pinyin} size={pairs[i].hanzi.length > 5 ? 19 : pairs[i].hanzi.length > 3 ? 24 : 30} /></View>
              </Tap>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

export function QuizView(props: QProps) {
  const { q, p, nl, locked, onAnswer } = props;
  const [picked, setPicked] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const sylKey = q.audio_pinyin as string | undefined;
  const audio = (q.audio as string | undefined) ?? (sylKey ? p.syl[sylKey] : undefined);
  const play = (rate?: number) => { if (sylKey) playSyl(p, sylKey, rate); else if (audio) say(audio, TTS(p), rate, q.voice as Voice | undefined); };
  useEffect(() => { if (audio && q.type !== 'choose_word') play(); }, [q.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (i: number, ans: number, text: string) => { setPicked(i); onAnswer(i === ans, text); };
  const ans = q.answer as number;
  const opts = (q.options ?? []) as WOpt[];
  const listenBox = (label: string) => (
    <Prompt label={label}>
      <BigRound icon="volume-high" onPress={() => play()} size={64} />
      <Pressable onPress={() => play(0.6)} style={{ marginTop: 8 }}><Text style={{ color: C.sub, fontSize: 13 }}>🐢 {ko(nl) ? '천천히' : 'Slower'}</Text></Pressable>
    </Prompt>
  );

  switch (q.type) {
    case 'choose_meaning': {
      const w = p.words[(q.prompt as { word: string }).word];
  return (
        <>
          <Prompt label={ko(nl) ? '뜻을 고르세요' : 'Choose the meaning'}>
            <Han text={w.hanzi} py={w.pinyin} size={34} />
            <View style={{ marginTop: 8 }}><SpeakerBtn onPress={() => play()} /></View>
          </Prompt>
          <Choices opts={opts.map((o) => ({ title: o.meaning![nl] }))} answer={ans} locked={locked} picked={picked} onPick={(i) => pick(i, ans, opts[ans].meaning![nl])} />
        </>
      );
    }
    case 'choose_word': {
      const m = (q.prompt as { meaning: G }).meaning;
  return (
        <>
          <Prompt label={ko(nl) ? '알맞은 단어를 고르세요' : 'Choose the word'}><Text style={{ fontSize: 22, fontWeight: '700', color: C.text }}>{m[nl]}</Text></Prompt>
          <Choices opts={opts.map((o) => ({ title: o.hanzi!, sub: o.pinyin }))} answer={ans} locked={locked} picked={picked} onPick={(i) => { say(wordSpeech(p.lang, opts[i].hanzi, opts[i].pinyin), TTS(p)); pick(i, ans, `${opts[ans].hanzi} ${opts[ans].pinyin}`); }} />
        </>
      );
    }
    case 'listen_pick_picture':
  return (
        <>
          {listenBox(ko(nl) ? '듣고 알맞은 그림을 고르세요' : 'Listen and pick the picture')}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {opts.map((o, i) => {
              const w = p.words[o.word!];
              const st = !locked ? 'idle' : i === ans ? 'correct' : i === picked ? 'wrong' : 'dim';
  return (
                <Tap key={i} onPress={locked ? undefined : () => pick(i, ans, `${p.words[opts[ans].word!].hanzi} ${p.words[opts[ans].word!].pinyin}`)} style={{ width: '48%', marginBottom: 10 }}>
                  <View style={{ backgroundColor: st === 'correct' ? C.greenBg : st === 'wrong' ? '#FFF1EF' : '#fff', borderWidth: 1.5, borderColor: st === 'correct' ? C.greenLine : st === 'wrong' ? '#F3A9A0' : C.line, borderRadius: 16, padding: 14, alignItems: 'center', opacity: st === 'dim' ? 0.6 : 1 }}>
                    <Text style={{ fontSize: 40 }}>{o.image || '❔'}</Text>
                    <Text style={{ fontSize: 14, color: C.text, marginTop: 4, fontWeight: '600', textAlign: 'center' }}>{w.meaning[nl]}</Text>
                    {locked ? <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{w.hanzi} {w.pinyin}</Text> : null}
                  </View>
                </Tap>
              );
            })}
          </View>
        </>
      );
    case 'pick_tone': {
      const show = q.show as { hanzi: string };
      const syl = q.syllable as string;
      const toneOpts = (q.options as number[]);
      const ai = toneOpts.indexOf(ans);
  return (
        <>
          <Prompt label={ko(nl) ? '듣고 성조를 고르세요' : 'Listen and pick the tone'}>
            <Han text={show.hanzi} py={locked ? syl : stripTone(syl)} size={40} />
            {locked ? <Meaning p={p} hanzi={show.hanzi} nl={nl} /> : null}
            <View style={{ marginTop: 8 }}><SpeakerBtn onPress={() => play()} /></View>
          </Prompt>
          <Choices opts={toneOpts.map((t) => ({ title: TONES(nl)[t - 1] }))} answer={ai} locked={locked} picked={picked} onPick={(i) => pick(i, ai, `${TONES(nl)[ans - 1]} · ${syl}`)} />
        </>
      );
    }
    case 'minimal_pair': {
      const o = q.options as string[];
  return (
        <>
          {listenBox(ko(nl) ? '어떤 소리였나요?' : 'Which sound did you hear?')}
          <Choices opts={o.map((x) => ({ title: x }))} answer={ans} locked={locked} picked={picked} onPick={(i) => pick(i, ans, o[ans])} />
          {locked ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>{o.map((x) => <Pressable key={x} onPress={() => playSyl(p, x)} style={{ margin: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, backgroundColor: C.coralSoft }}><Text style={{ color: C.coralText, fontWeight: '600' }}>🔊 {x}</Text></Pressable>)}</View> : null}
        </>
      );
    }
    case 'kana_reading': { // Japanese: a kanji word and four readings, or a sound and four spellings
      const w = p.words[q.word as string], o = q.options as string[];
  return (
        <>
          <Prompt label={q.listen ? (ko(nl) ? '듣고 맞는 글자를 고르세요' : 'Listen and pick the spelling') : ko(nl) ? '어떻게 읽을까요?' : 'How is it read?'}>
            {q.listen ? <BigRound icon="volume-high" onPress={() => play()} size={64} /> : null}
            {!q.listen || locked ? <Han text={w.hanzi} py={locked ? w.pinyin : undefined} size={34} /> : null}
            <Text style={{ fontSize: 14, color: C.sub, marginTop: 6 }}>{w.meaning[nl]}</Text>
          </Prompt>
          <Choices opts={o.map((x) => ({ title: x, sub: q.listen && !locked ? undefined : toRomaji(x) }))} answer={ans} locked={locked} picked={picked} onPick={(i) => { say(wordSpeech(p.lang, w.hanzi, w.pinyin), TTS(p)); pick(i, ans, `${o[ans]} ${toRomaji(o[ans])}`); }} />
        </>
      );
    }
    case 'pinyin_dictation': {
      const blocks = (q.blocks as string[]).map((b) => ({ t: b, p: '' }));
      const rev = q.reveal as { hanzi: string; pinyin: string };
      return (
        <View style={{ flex: 1 }}>
          {listenBox(p.lang === 'ja' ? (ko(nl) ? '듣고 글자를 골라 보세요' : 'Listen and spell it in kana') : ko(nl) ? '듣고 병음을 골라 보세요' : 'Listen and build the pinyin')}
          <Builder blocks={blocks} answer={q.answer as string[]} locked={locked} nl={nl} show={(t) => <Text style={{ fontSize: 18, fontWeight: '600', color: C.text }}>{t.t}</Text>} onDone={(ok) => onAnswer(ok, `${rev.hanzi} ${rev.pinyin}`)} />
          {locked ? <View style={{ marginTop: 10 }}><Han text={rev.hanzi} py={rev.pinyin} size={26} /><Meaning p={p} hanzi={rev.hanzi} nl={nl} /></View> : null}
        </View>
      );
    }
    case 'order_sentence': {
      const s = p.sentences[q.sentence as string];
      return (
        <View style={{ flex: 1 }}>
          <Prompt label={ko(nl) ? '순서대로 문장을 만드세요' : 'Put the words in order'}>
            <Text style={{ fontSize: 19, fontWeight: '700', color: C.text, textAlign: 'center' }}>{(q.prompt as { meaning: G }).meaning[nl]}</Text>
            <View style={{ marginTop: 8 }}><SpeakerBtn onPress={() => say(tokSpeech(p.lang, s.tokens), TTS(p))} /></View>
          </Prompt>
          <Builder blocks={q.blocks as Tok[]} answer={q.answer as string[]} locked={locked} nl={nl} show={(t) => <><Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{t.t}</Text><Text style={{ fontSize: 11, color: C.sub }}>{t.p}</Text></>} onDone={(ok) => { say(tokSpeech(p.lang, s.tokens), TTS(p)); onAnswer(ok, `${s.hanzi} ${s.pinyin}`); }} />
        </View>
      );
    }
    case 'fill_blank': {
      const s = p.sentences[q.sentence as string];
  return (
        <>
          <Prompt label={ko(nl) ? '빈칸에 알맞은 말을 고르세요' : 'Fill in the blank'}>
            <Han tokens={(q.tokens as Tok[]).map((t) => (t.t === '＿＿' ? { t: locked ? opts[ans].hanzi! : '＿＿', p: locked ? opts[ans].pinyin! : '' } : t))} size={24} />
            <Text style={{ color: C.sub, marginTop: 6, textAlign: 'center' }}>{(q.meaning as G)[nl]}</Text>
          </Prompt>
          <Choices opts={opts.map((o) => ({ title: o.hanzi!, sub: o.pinyin }))} answer={ans} locked={locked} picked={picked} onPick={(i) => { say(tokSpeech(p.lang, s.tokens), TTS(p)); pick(i, ans, `${opts[ans].hanzi} ${opts[ans].pinyin}`); }} />
        </>
      );
    }
    case 'listen_true_false': {
      const s = p.sentences[q.sentence as string];
      const a = (q.answer as boolean) ? 0 : 1;
  return (
        <>
          <Prompt label={ko(nl) ? '듣고 맞으면 O, 틀리면 X' : 'Listen: true or false?'}>
            <BigRound icon="volume-high" onPress={() => play()} size={64} />
            {showText || locked ? <View style={{ marginTop: 8 }}><Han tokens={s.tokens} size={20} />{locked ? <Text style={{ textAlign: 'center', fontSize: 15, fontWeight: '700', color: C.green, marginTop: 6 }}>{ko(nl) ? '진짜 뜻: ' : 'Meaning: '}{s.meaning[nl]}</Text> : null}</View> : <Pressable onPress={() => setShowText(true)} style={{ marginTop: 8 }}><Text style={{ color: C.coralText, fontWeight: '600' }}>{ko(nl) ? '글자 보기' : 'Show text'}</Text></Pressable>}
            <View style={{ marginTop: 12, backgroundColor: C.coralSoft, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 }}><Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>“{(q.statement as G)[nl]}”</Text></View>
          </Prompt>
          <Choices opts={[{ title: ko(nl) ? 'O 맞아요' : 'O True' }, { title: ko(nl) ? 'X 아니에요' : 'X False' }]} answer={a} locked={locked} picked={picked} onPick={(i) => pick(i, a, s.meaning[nl])} />
        </>
      );
    }
    case 'match_pairs':
      return <MatchPairs {...props} />;
    default:
      return null;
  }
}

/* ---------- the day's flow ---------- */
type Step =
  | { k: 'word'; id: string }
  | { k: 'grammar'; id: string }
  | { k: 'quiz'; q: Quiz }
  | { k: 'mission'; id: string }
  | { k: 'shadow'; ids: string[]; redo: number };

const BLOCK_NAME: Record<string, G> = {
  review: { ko: '복습', en: 'Review' }, new_words: { ko: '새 단어', en: 'New words' }, new_expressions: { ko: '새 표현', en: 'New expressions' },
  tones: { ko: '성조 연습', en: 'Tones' }, pinyin: { ko: '병음 연습', en: 'Pinyin' }, dialogue: { ko: '대화 연습', en: 'Dialogue' },
  grammar: { ko: '문법', en: 'Grammar' }, pattern: { ko: '문형', en: 'Patterns' }, listening: { ko: '듣기', en: 'Listening' }, reading: { ko: '읽기', en: 'Reading' },
  writing: { ko: '쓰기', en: 'Writing' }, build: { ko: '문장 만들기', en: 'Build' }, shadowing: { ko: '따라 말하기', en: 'Shadowing' },
  wrap_up: { ko: '마무리', en: 'Wrap-up' }, mission: { ko: '대화 미션', en: 'Chat mission' }, mock: { ko: '미니 모의고사', en: 'Mini mock' }, mini_mock: { ko: '미니 모의고사', en: 'Mini mock' }, story_mission: { ko: '스토리 미션', en: 'Story mission' },
  weak_words: { ko: '약한 단어', en: 'Weak words' }, mistake_review: { ko: '오답 복습', en: 'Mistake review' },
};

function meaningQuiz(p: Pack, wid: string): Quiz {
  const w = p.words[wid];
  const others = shuffle(Object.values(p.words).filter((x) => x.week <= w.week + 1 && x.meaning.ko !== w.meaning.ko)).slice(0, 3);
  const options = shuffle([w, ...others]).map((x) => ({ meaning: x.meaning }));
  return { id: `rv-${wid}`, type: 'choose_meaning', prompt: { word: wid }, audio: w.hanzi, options, answer: options.findIndex((o) => o.meaning === w.meaning), xp: 10 };
}

function planDay(p: Pack, d: PDay, track: 'exam' | 'conversation', review: string[]) {
  const qById = new Map(d.quizzes.map((q) => [q.id, q]));
  const used = new Set<string>();
  const steps: { s: Step; block: string }[] = [];
  for (const b0 of d.tracks[track].blocks) {
    const b = b0.block === 'mission' && !(b0.mission && p.missions[b0.mission]) ? { ...b0, block: 'wrap_up' } : b0;
    const push = (s: Step, block: string) => steps.push({ s, block });
    if (b.block === 'review' || b.block === 'weak_words' || b.block === 'mistake_review') { (review.length ? review : shuffle(b.srsWords ?? [])).slice(0, 5).forEach((w) => p.words[w] && push({ k: 'quiz', q: meaningQuiz(p, w) }, b.block)); continue; }
    if (b.block === 'shadowing') { push({ k: 'shadow', ids: d.shadowing.fixed.slice(0, Math.min(10, d.shadowing.maxPerDay)), redo: Math.min(3, d.shadowing.redoSlots) }, b.block); continue; }
    (b.words ?? []).forEach((w) => !used.has(w) && (used.add(w), push({ k: 'word', id: w }, b.block)));
    (b.cards ?? []).forEach((c) => { const id = `${p.lang}-g${d.week}-${c}`; if (p.grammar[id] && !used.has(id)) { used.add(id); push({ k: 'grammar', id }, b.block); } });
    if (b.mission && p.missions[b.mission]) push({ k: 'mission', id: b.mission }, b.block);
    (b.quizzes ?? []).forEach((id) => { const q = qById.get(id); if (q && !used.has(id)) { used.add(id); push({ k: 'quiz', q }, b.block); } });
  }
  return steps;
}

function WordCard({ p, id, nl }: { p: Pack; id: string; nl: NL }) {
  const w = p.words[id];
  useEffect(() => { say(wordSpeech(p.lang, w.hanzi, w.pinyin), TTS(p)); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Card style={{ padding: 24, alignItems: 'center' }}>
      <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '새 단어' : 'NEW WORD'}</Text>
      {w.image ? <Text style={{ fontSize: 54, marginTop: 10 }}>{w.image}</Text> : null}
      <View style={{ marginTop: 10 }}><Han text={w.hanzi} py={w.pinyin} size={44} /></View>
      <Text style={{ fontSize: 20, fontWeight: '600', color: C.text, marginTop: 12 }}>{w.meaning[nl]}</Text>
      <View style={{ flexDirection: 'row', marginTop: 14 }}>
        <SpeakerBtn onPress={() => say(wordSpeech(p.lang, w.hanzi, w.pinyin), TTS(p))} size={36} />
        <Pressable onPress={() => say(wordSpeech(p.lang, w.hanzi, w.pinyin), TTS(p), 0.55)} style={{ marginLeft: 14, justifyContent: 'center' }}><Text style={{ color: C.sub }}>🐢 {ko(nl) ? '천천히' : 'Slower'}</Text></Pressable>
      </View>
    </Card>
  );
}

function GrammarCard({ p, id, nl, block }: { p: Pack; id: string; nl: NL; block?: string }) {
  const g = p.grammar[id];
  const isPron = block === 'tones' || block === 'pinyin' || g.kind === 'pronunciation';
  return (
    <Card style={{ padding: 20 }}>
      <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{isPron ? (ko(nl) ? '오늘의 발음' : 'PRONUNCIATION') : (ko(nl) ? '오늘의 문법' : 'GRAMMAR')}</Text>
      <Text style={{ fontSize: 17, color: C.text, marginTop: 8, lineHeight: 25, fontWeight: '600' }}>{g.text[nl]}</Text>
      {g.examples.map((e) => p.sentences[e] && (
        <Tap key={e} onPress={() => say(tokSpeech(p.lang, p.sentences[e].tokens), TTS(p))} style={{ marginTop: 14 }}>
          <View style={{ backgroundColor: C.ivory, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.lineSoft }}>
            <Han tokens={p.sentences[e].tokens} size={20} center={false} />
            <Text style={{ color: C.sub, marginTop: 2 }}>🔊 {p.sentences[e].meaning[nl]}</Text>
          </View>
        </Tap>
      ))}
    </Card>
  );
}

/** The word's (or sentence's) meaning in the learner's language, shown once a question is answered. */
function Meaning({ p, hanzi, nl }: { p: Pack; hanzi: string; nl: NL }) {
  const m = Object.values(p.words).find((w) => w.hanzi === hanzi)?.meaning ?? Object.values(p.sentences).find((x) => x.hanzi === hanzi)?.meaning;
  if (!m) return null;
  return <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: '700', color: C.coralText, marginTop: 6 }}>{m[nl]}</Text>;
}

/** About how long a chat line takes to read aloud, so the next speaker waits for it to finish instead of cutting it off. */
const lineMs = (hanzi: string) => 900 + [...hanzi].length * 330;

function Mission({ m, p, nl, onDone }: { m: PMission; p: Pack; nl: NL; onDone: (mistakes: number) => void }) {
  const [at, setAt] = useState(0);
  const [waiting, setWaiting] = useState(false); // the learner's answer is still being read aloud
  const [log, setLog] = useState<{ me: boolean; line: Omit<MissionLine, 'speaker'> & { speaker?: string } }[]>([]);
  const [miss, setMiss] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const sfx = useSfx();
  const step = m.steps[at];
  useEffect(() => {
    if (!step) return;
    if (!('choose' in step)) {
      const t1 = setTimeout(() => { setLog((l) => [...l, { me: false, line: step }]); say(tokSpeech(p.lang, step.tokens), TTS(p)); }, 150);
      const t2 = setTimeout(() => setAt((a) => a + 1), 150 + lineMs(step.hanzi));
  return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [at]); // eslint-disable-line react-hooks/exhaustive-deps
  const choice = !waiting && step && 'choose' in step ? shuffleOnce(step as MissionChoice, at) : null;
  return (
    <View style={{ flex: 1 }}>
      <Card style={{ padding: 14, marginBottom: 12 }}>
        <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '대화 미션' : 'CHAT MISSION'}</Text>
        <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 4 }}>{m.title[nl]}</Text>
      </Card>
      {log.map((x, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', alignSelf: x.me ? 'flex-end' : 'flex-start', maxWidth: '94%', marginBottom: 12 }}>
          {!x.me ? <SpeakerAvatar name={x.line.speaker || '?'} /> : null}
          <View style={{ flexShrink: 1, alignItems: x.me ? 'flex-end' : 'flex-start' }}>
          <Text style={{ fontSize: 12, color: C.sub, marginBottom: 3 }}>{x.me ? (ko(nl) ? '나' : 'Me') : x.line.speaker}</Text>
          <Tap onPress={() => say(tokSpeech(p.lang, x.line.tokens), TTS(p), 0.85, x.me)}>
            <View style={{ backgroundColor: x.me ? '#FCDCD5' : '#fff', borderRadius: 16, padding: 12, ...shadow }}>
              <Han tokens={x.line.tokens} size={19} center={false} />
              <Text style={{ fontSize: 13, color: C.sub, marginTop: 2 }}>{x.line.meaning[nl]}</Text>
            </View>
          </Tap>
          </View>
          {x.me ? <SpeakerAvatar name="me" me /> : null}
        </View>
      ))}
      {choice ? (
        <View style={{ marginTop: 6 }}>
          <Text style={{ fontSize: 14, color: C.text, marginBottom: 8, fontWeight: '600' }}>{ko(nl) ? '뭐라고 답할까요?' : 'What do you say?'}</Text>
          {choice.map((c, i) => (
            <Tap key={`${at}-${i}`} onPress={() => {
              if (c.correct) { sfx('correct'); setLog((l) => [...l, { me: true, line: c }]); say(tokSpeech(p.lang, c.tokens), TTS(p), 0.85, true); setWrong(null); setWaiting(true); setTimeout(() => { setWaiting(false); setAt(at + 1); }, lineMs(c.hanzi)); }
              else { sfx('wrong'); setMiss(miss + 1); setWrong(i); }
            }} style={{ marginBottom: 8 }}>
              <View style={{ backgroundColor: wrong === i ? '#FFF1EF' : '#fff', borderWidth: 1.5, borderColor: wrong === i ? '#F3A9A0' : C.line, borderRadius: 14, padding: 12 }}>
                <Han tokens={c.tokens} size={18} center={false} />
                {wrong === i ? <Text style={{ color: C.coralText, fontSize: 13 }}>{c.meaning[nl]} · {ko(nl) ? '다시 골라 보세요' : 'Try another'}</Text> : null}
              </View>
            </Tap>
          ))}
        </View>
      ) : null}
      <View style={{ flex: 1, minHeight: 12 }} />
      {!step ? <CTA label={ko(nl) ? '미션 완료' : 'Mission done'} arrow={false} onPress={() => onDone(miss)} /> : null}
    </View>
  );
}
const shuffled = new Map<string, MissionChoice['choose']>();
function shuffleOnce(c: MissionChoice, at: number) {
  const k = `${c.choose[0].hanzi}-${at}`;
  if (!shuffled.has(k)) shuffled.set(k, shuffle(c.choose));
  return shuffled.get(k)!;
}

/** Listen and repeat out loud, then rate yourself. Max 10 sentences a day, no speech recognition. */
function Shadowing({ p, ids, redo, nl, onDone }: { p: Pack; ids: string[]; redo: number; nl: NL; onDone: () => void }) {
  const [queue, setQueue] = useState(ids.slice(0, 10));
  const [at, setAt] = useState(0);
  const [reps, setReps] = useState(0);
  const [redoUsed, setRedoUsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const sfx = useSfx();
  const s = p.sentences[queue[at]];

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playLine = (rate?: number) => {
    if (!s) return;
    clearTimer();
    setPlaying(true);
    say(tokSpeech(p.lang, s.tokens), TTS(p), rate);
    const ms = rate && rate < 0.8 ? 2200 : 1600;
    timerRef.current = setTimeout(() => setPlaying(false), ms);
  };

  useEffect(() => {
    if (s) {
      clearTimer();
      say(tokSpeech(p.lang, s.tokens), TTS(p));
    }
  return () => clearTimer();
  }, [at]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!s) return null;

  const practiceTap = () => {
    setReps((r) => Math.min(2, r + 1));
    playLine();
  };

  const rate = (again: boolean) => {
    clearTimer();
    setPlaying(false);
    sfx(again ? 'click' : 'correct');
    let q = queue;
    if (again && redoUsed < redo && q.length < 10) {
      q = [...q, queue[at]];
      setQueue(q);
      setRedoUsed(redoUsed + 1);
    }
    setReps(0);
    if (at + 1 < q.length) setAt(at + 1);
    else onDone();
  };

  const ratings: {
    key: string;
    label: string;
    sub: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    bg: string;
    border: string;
    again: boolean;
  }[] = [
    {
      key: 'same',
      label: ko(nl) ? '똑같아요' : 'Exact match',
      sub: ko(nl) ? '잘 들렸어요' : 'Sounds great',
      icon: 'checkmark-circle',
      color: '#2E9E5B',
      bg: '#EEF8F1',
      border: '#BFE8CD',
      again: false,
    },
    {
      key: 'off',
      label: ko(nl) ? '조금 달라요' : 'A bit off',
      sub: ko(nl) ? '한 번 더 볼래요' : 'Review later',
      icon: 'sparkles',
      color: '#D97B18',
      bg: '#FFF6E8',
      border: '#F6D8AA',
      again: true,
    },
    {
      key: 'again',
      label: ko(nl) ? '다시 할래요' : 'Try again',
      sub: ko(nl) ? '큐에 추가해요' : 'Add to queue',
      icon: 'refresh-circle',
      color: C.coralText,
      bg: '#FFF0EE',
      border: '#F5C4BC',
      again: true,
    },
  ];

  return (
    <View style={{ gap: 16 }}>
      {/* Top badge + compact progress dots */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
          <Ionicons name="headset" size={15} color={C.coralText} />
          <Text style={{ fontSize: 12.5, color: C.coralText, fontWeight: '800', marginLeft: 5 }}>
            {ko(nl) ? '듣고 따라 말하기' : 'Listen & Repeat'}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            {queue.map((qid, idx) => (
              <View
                key={`${qid}-${idx}`}
                style={{
                  width: idx === at ? 16 : 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: idx < at ? C.green : idx === at ? C.coral : '#EADCD7',
                }}
              />
            ))}
          </View>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.sub }}>{at + 1}/{queue.length}</Text>
        </View>
      </View>

      {/* Main sentence card */}
      <Card style={{ paddingHorizontal: 20, paddingTop: 26, paddingBottom: 18, alignItems: 'center' }}>
        <Han tokens={s.tokens} size={30} />
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 15.5, fontWeight: '500', marginTop: 10 }}>
          {s.meaning[nl]}
        </Text>
        <View style={{ width: '100%', height: 1, backgroundColor: C.lineSoft, marginTop: 20, marginBottom: 14 }} />
        <View style={{ flexDirection: 'row', width: '100%', gap: 10 }}>
          <Tap onPress={() => playLine()} style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.coralSoft, borderRadius: 14, paddingVertical: 11, paddingHorizontal: 10 }}>
              <Ionicons name="volume-high" size={18} color={C.coralText} />
              <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 14, marginLeft: 6 }}>
                {ko(nl) ? '듣기 (1.0×)' : 'Listen (1.0×)'}
              </Text>
            </View>
          </Tap>
          <Tap onPress={() => playLine(0.55)} style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF7F2', borderWidth: 1, borderColor: '#F3DDD3', borderRadius: 14, paddingVertical: 11, paddingHorizontal: 10 }}>
              <Text style={{ fontSize: 15, marginRight: 5 }}>🐢</Text>
              <Text style={{ color: C.text, fontWeight: '700', fontSize: 14 }}>
                {ko(nl) ? '천천히 (0.6×)' : 'Slow (0.6×)'}
              </Text>
            </View>
          </Tap>
        </View>
      </Card>

      {/* Mascot + speaking practice zone */}
      <Card style={{ paddingVertical: 18, paddingHorizontal: 16, alignItems: 'center' }}>
        <Mascot k={LANGS[p.lang].img.speak} width={116} />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 4, gap: 6 }}>
          <Wave active={playing} />
          <BigRound icon="mic" onPress={practiceTap} active={playing} size={68} />
          <Wave active={playing} flip />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 }}>
          {[1, 2].map((n) => {
            const done = reps >= n;
  return (
              <View
                key={n}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: done ? '#EEF8F1' : '#F6F0EE',
                  borderWidth: 1,
                  borderColor: done ? '#BFE8CD' : C.lineSoft,
                  borderRadius: 999,
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                }}
              >
                <Ionicons name={done ? 'checkmark-circle' : 'ellipse-outline'} size={15} color={done ? '#2E9E5B' : C.muted} />
                <Text style={{ fontSize: 12.5, fontWeight: '700', color: done ? '#2E9E5B' : C.sub, marginLeft: 4 }}>
                  {ko(nl) ? `${n}회` : `Try ${n}`}
                </Text>
              </View>
            );
          })}
        </View>
        <Text style={{ textAlign: 'center', color: reps > 0 ? C.coralText : C.sub, fontSize: 13.5, fontWeight: '600', marginTop: 10 }}>
          {reps === 0
            ? (ko(nl) ? '마이크를 눌러 소리 내어 2번 따라 말해 보세요' : 'Tap the mic and say it out loud twice')
            : reps === 1
              ? (ko(nl) ? '좋아요! 한 번 더 따라 말하거나 바로 평가해요' : 'Nice! Say it once more or rate below')
              : (ko(nl) ? '잘했어요! 아래에서 내 발음을 평가해 주세요' : 'Awesome! Rate how you sounded below')}
        </Text>
      </Card>

      {/* Self-rating cards */}
      <View>
        <Text style={{ fontSize: 13, fontWeight: '800', color: C.sub, textAlign: 'center', marginBottom: 10, letterSpacing: 0.3 }}>
          {ko(nl) ? '내 발음은 어땠나요?' : 'HOW DID IT SOUND?'}
        </Text>
        <View style={{ flexDirection: 'row', gap: 8, opacity: reps ? 1 : 0.45 }}>
          {ratings.map((x) => (
            <Tap key={x.key} onPress={reps ? () => rate(x.again) : undefined} style={{ flex: 1 }}>
              <View style={{
                backgroundColor: reps ? x.bg : '#fff',
                borderWidth: 1.5,
                borderColor: reps ? x.border : C.line,
                borderRadius: 16,
                paddingVertical: 14,
                paddingHorizontal: 6,
                alignItems: 'center',
              }}>
                <Ionicons name={x.icon} size={24} color={reps ? x.color : C.muted} />
                <Text style={{ fontWeight: '800', color: reps ? x.color : C.sub, fontSize: 13.5, marginTop: 6, textAlign: 'center' }}>
                  {x.label}
                </Text>
                <Text style={{ fontSize: 11, color: C.sub, marginTop: 2, textAlign: 'center' }}>
                  {x.sub}
                </Text>
              </View>
            </Tap>
          ))}
        </View>
        {!reps ? (
          <Text style={{ textAlign: 'center', color: C.muted, fontSize: 12, marginTop: 8 }}>
            {ko(nl) ? '먼저 위 마이크 버튼을 눌러 따라 말해 보세요' : 'Tap the mic button above first to unlock rating'}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export function DailyDayScreen({ id }: { id: string }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s, set } = useStore();
  const { cp, setCp, tl } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { height } = useScreenSize();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl)!;
  const d = p.days.find((x) => x.id === id)!;
  const track = s.goal === 'exam' ? 'exam' : 'conversation';
  const steps = useMemo(() => planDay(p, d, track, cp.wordsMissed), [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; answer: string } | null>(null);
  const [tally, setTally] = useState({ xp: 0, right: 0, total: 0 });
  const [missed, setMissed] = useState<string[]>([]);
  const [fixed, setFixed] = useState<string[]>([]);
  const [end, setEnd] = useState(false);
  const [combo, setCombo] = useState(0);
  const [reward, setReward] = useState({ bonus: 0, perfect: false, weekDone: false });
  const cur = steps[i];
  useLayoutEffect(() => { stopAllSpeech(); }, [i, end]);

  const next = () => { setResult(null); if (i + 1 < steps.length) setI(i + 1); else finish(); };
  const finish = () => {
    const acc = tally.total ? Math.round((tally.right / tally.total) * 100) : 100;
    const done = Array.from(new Set([...cp.dayDone, d.id]));
    // Bonuses: a perfect day, and finishing the whole week (all its days) for the first time.
    const perfect = tally.total > 0 && tally.right === tally.total;
    const weekIds = p.days.filter((x) => x.week === d.week).map((x) => x.id);
    const weekDone = !weekIds.every((x) => cp.dayDone.includes(x)) && weekIds.every((x) => done.includes(x));
    const bonus = (perfect ? 20 : 0) + (weekDone ? 50 : 0);
    const gained = tally.xp + bonus;
    const week = [...s.weekXp]; week[(new Date().getDay() + 6) % 7] += gained;
    const review = Array.from(new Set([...cp.wordsMissed.filter((w) => !fixed.includes(w)), ...missed]));
    const calib = cp.placementBand !== null && cp.calib.length < 3 ? [...cp.calib, acc] : cp.calib;
    const today = todayStr();
    set({ xp: s.xp + gained, weekXp: week, streak: nextStreak(s.streak, s.lastStudy, today), lastStudy: today });
    setCp({ dayDone: done, wordsMissed: review, calib });
    setReward({ bonus, perfect, weekDone });
    playSfx(perfect || weekDone ? 'perfect' : 'complete', s.sound);
    setEnd(true);
  };
  const onAnswer = (q: Quiz) => (ok: boolean, answer: string) => {
    playSfx(ok ? 'correct' : 'wrong', s.sound);
    setResult({ ok, answer });
    setCombo((c) => (ok ? c + 1 : 0));
    setTally((t) => ({ xp: t.xp + (ok ? q.xp : 0), right: t.right + (ok ? 1 : 0), total: t.total + 1 }));
    const wid = (q.prompt as { word?: string } | undefined)?.word;
    if (wid) (ok ? setFixed : setMissed)((m) => [...m, wid]);
  };

  if (end) {
    const acc = tally.total ? Math.round((tally.right / tally.total) * 100) : 100;
    // The next day in order, if it is already open for this learner.
    const ordered = [...p.days].sort((a, b) => a.week - b.week || a.day - b.day);
    const cand = ordered[ordered.findIndex((x) => x.id === d.id) + 1];
    const after = courseState(p, cp.dayDone, cp.startWeek, cp.skipTo, cp.testsPassed, isAdmin);
    const nextDay = cand && after.isOpen(cand) ? cand : null;
    const curWeek = d.week;
  return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} maxH={height * 0.36} />
        <Burst />
        <Text style={{ fontSize: 25, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: -22, paddingHorizontal: 12 }}>{ko(nl) ? '축하해요!' : 'Lesson complete!'} {L.done}</Text>
        <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 2, marginBottom: 12, paddingHorizontal: 16 }}>{(() => { const ch = chapterOf(p, d.id, nl), dt = dayTitle(d, nl); return ch && ch !== dt ? `${ch} · ${dt}` : dt || ch; })()}</Text>
        <View style={{ flexDirection: 'row', paddingHorizontal: 14 }}>
          <Card style={{ flex: 1, marginHorizontal: 4, paddingVertical: 10, paddingHorizontal: 12 }}>
            <Ionicons name="flash" size={18} color={C.orange} />
            <CountUp to={tally.xp + reward.bonus} prefix="+" style={{ fontSize: 21, fontWeight: '800', color: C.text, marginTop: 2 }} />
            <Text style={{ fontSize: 12, color: C.sub }}>{ko(nl) ? '획득 XP' : 'XP earned'}</Text>
          </Card>
          <Card style={{ flex: 1, marginHorizontal: 4, paddingVertical: 10, paddingHorizontal: 12 }}>
            <Ionicons name="disc" size={18} color="#F0546A" />
            <Text style={{ fontSize: 21, fontWeight: '800', color: C.text, marginTop: 2 }}>{acc}%</Text>
            <Text style={{ fontSize: 12, color: C.sub }}>{ko(nl) ? '정확도' : 'Accuracy'}</Text>
          </Card>
          <Card style={{ flex: 1, marginHorizontal: 4, paddingVertical: 10, paddingHorizontal: 12 }}>
            <Ionicons name="flame" size={18} color="#F0546A" />
            <Text style={{ fontSize: 21, fontWeight: '800', color: C.text, marginTop: 2 }}>{s.streak}</Text>
            <Text style={{ fontSize: 12, color: C.sub }}>{ko(nl) ? '연속 학습' : 'Day streak'}</Text>
          </Card>
        </View>
        {reward.perfect || reward.weekDone ? (
          <Text style={{ textAlign: 'center', color: C.coralText, fontWeight: '700', marginTop: 10, paddingHorizontal: 18 }}>
            {[reward.perfect ? (ko(nl) ? '퍼펙트! 전부 맞혔어요 · +20 XP' : 'Perfect! Every answer right · +20 XP') : '', reward.weekDone ? (ko(nl) ? `${weekTheme(p, d.week)?.[nl] ?? '단원'} 완주! · +50 XP` : `${weekTheme(p, d.week)?.en ?? 'Unit'} complete! · +50 XP`) : ''].filter(Boolean).join('   ')}
          </Text>
        ) : null}
        {/* shrinks to fit the screen; the word list scrolls inside it when long */}
        <Card style={{ marginHorizontal: 18, marginTop: 12, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6, flexShrink: 1, minHeight: 0 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 4 }}>{ko(nl) ? '새로 배운 단어' : 'New words learned'}</Text>
          <ScrollView style={{ flexGrow: 0 }}>
            {d.newWords.map((id) => p.words[id]).filter(Boolean).map((w) => (
              <View key={w.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 18, fontWeight: '700', color: C.text }}>{w.hanzi}</Text>
                  <Text style={{ fontSize: 13, color: C.sub }}>{w.pinyin} · {ko(nl) ? w.meaning.ko : w.meaning.en}</Text>
                </View>
                <SpeakerBtn onPress={() => say(wordSpeech(p.lang, w.hanzi, w.pinyin), TTS(p))} size={32} />
              </View>
            ))}
          </ScrollView>
        </Card>
        {missed.length ? <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 8, paddingHorizontal: 24 }}>{ko(nl) ? `틀린 단어 ${missed.length}개는 다음 레슨 복습에 나와요.` : `${missed.length} missed words come back in the next review.`}</Text> : null}
        <View style={{ flex: 1 }} />
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 8, gap: 10 }}>
          {!nextDay && after.gate ? <CTA label={ko(nl) ? `시험 보러 가기 · ${testTitle(after.gate, tl, nl, s.goal === 'exam' ? 'exam' : 'conversation')}` : `Take the test · ${testTitle(after.gate, tl, nl, s.goal === 'exam' ? 'exam' : 'conversation')}`} onPress={() => nav.reset({ name: 'dailyTest', id: after.gate!.id })} /> : null}
          {nextDay ? <CTA label={ko(nl) ? (nextDay.week !== curWeek ? `다음 주제 바로 하기 · ${weekTheme(p, nextDay.week)?.[nl] ?? ''}` : `다음 레슨 바로 하기 · ${dayTitle(nextDay, nl)}`) : (nextDay.week !== curWeek ? `Next topic · ${weekTheme(p, nextDay.week)?.en ?? ''}` : `Next lesson · ${dayTitle(nextDay, nl)}`)} arrow={false} onPress={() => nav.reset({ name: 'day', id: nextDay.id })} /> : null}
          <CTA label={ko(nl) ? '코스 지도로' : 'Back to the map'} arrow={false} onPress={() => nav.reset({ name: 'daily' })} />
        </View>
      </View>
    );
  }

  const isQuiz = cur.s.k === 'quiz';
  const needsNext = cur.s.k === 'word' || cur.s.k === 'grammar' || (isQuiz && result);
  return (
    <Screen>
      <View style={{ paddingHorizontal: 18, paddingTop: 6 }}>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13.5 }}>{(() => { const ch = chapterOf(p, d.id, nl), dt = dayTitle(d, nl), bn = BLOCK_NAME[cur.block]?.[nl] ?? cur.block; return [ch && ch !== dt ? ch : '', dt, bn].filter(Boolean).join(' · '); })()}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={(i + (needsNext ? 1 : 0)) / steps.length} style={{ flex: 1, marginLeft: 12 }} />
          {combo >= 3 ? <Text style={{ marginLeft: 10, fontWeight: '800', color: C.orange }}>🔥 {combo}</Text> : null}
        </View>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingBottom: 12 }} key={i}>
        {cur.s.k === 'word' ? <WordCard p={p} id={cur.s.id} nl={nl} /> : null}
        {cur.s.k === 'grammar' ? <GrammarCard p={p} id={cur.s.id} nl={nl} block={cur.block} /> : null}
        {cur.s.k === 'quiz' ? <QuizView q={cur.s.q} p={p} nl={nl} locked={!!result} onAnswer={onAnswer(cur.s.q)} /> : null}
        {cur.s.k === 'mission' ? <Mission p={p} m={p.missions[cur.s.id]} nl={nl} onDone={(mistakes) => { setTally((t) => ({ xp: t.xp + 20, right: t.right + (mistakes ? 0 : 1), total: t.total + 1 })); next(); }} /> : null}
        {cur.s.k === 'shadow' ? <Shadowing p={p} ids={cur.s.ids} redo={cur.s.redo} nl={nl} onDone={() => { setTally((t) => ({ ...t, xp: t.xp + 10 })); next(); }} /> : null}
      </ScrollView>
      {needsNext ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          {result ? <Feedback ok={result.ok} nl={nl} answer={result.answer} /> : null}
          <CTA label="Continue" arrow={false} onPress={next} />
        </View>
      ) : null}
    </Screen>
  );
}

/* ---------- review game: the words you missed, five at a time ---------- */
const REVIEW_ROUND = 5;
const wordOf = (q: Quiz) => (q.prompt as { word: string }).word;

export function DailyReviewScreen() {
  const { s, set } = useStore();
  const { cp, setCp, tl } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl)!;
  // The missed words, shuffled once per visit, as meaning questions.
  const quizzes = useMemo(() => shuffle(cp.wordsMissed.filter((w) => p.words[w])).map((w) => meaningQuiz(p, w)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const rounds = Math.ceil(quizzes.length / REVIEW_ROUND);
  const [round, setRound] = useState(0);
  const [i, setI] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; answer: string } | null>(null);
  const [got, setGot] = useState<string[]>([]); // words answered right in this round
  const [summary, setSummary] = useState<{ right: number; total: number; xp: number } | null>(null);
  const batch = quizzes.slice(round * REVIEW_ROUND, (round + 1) * REVIEW_ROUND);
  const cur = batch[i];
  useLayoutEffect(() => { stopAllSpeech(); }, [round, i, summary]);

  if (!quizzes.length) {
  return (
      <Screen>
        <View style={{ paddingHorizontal: 18, paddingTop: 6 }}><RoundIcon name="close" size={34} onPress={nav.back} /></View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 }}>
          <Mascot k={L.img.done} width={200} />
          <Text style={{ fontSize: 18, fontWeight: '700', color: C.text, marginTop: 10, textAlign: 'center' }}>{ko(nl) ? '복습할 단어가 없어요' : 'No words to review'}</Text>
          <Text style={{ color: C.sub, marginTop: 6, textAlign: 'center' }}>{ko(nl) ? '틀린 단어가 생기면 여기서 다시 풀 수 있어요.' : 'Missed words show up here to practise.'}</Text>
        </View>
        <View style={{ padding: 18 }}><CTA label={ko(nl) ? '코스 지도로' : 'Back to the map'} arrow={false} onPress={() => nav.reset({ name: 'daily' })} /></View>
      </Screen>
    );
  }

  const answer = (ok: boolean, text: string) => {
    playSfx(ok ? 'correct' : 'wrong', s.sound);
    setResult({ ok, answer: text });
    if (ok) setGot((g) => [...g, wordOf(cur)]);
  };
  const finishRound = () => {
    const won = batch.filter((q) => got.includes(wordOf(q)));
    const xp = won.reduce((a, q) => a + q.xp, 0);
    const today = todayStr();
    const week = [...s.weekXp]; week[(new Date().getDay() + 6) % 7] += xp;
    set({ xp: s.xp + xp, weekXp: week, streak: nextStreak(s.streak, s.lastStudy, today), lastStudy: today });
    // Words answered right leave the review list; wrong ones stay for the next visit.
    setCp({ wordsMissed: cp.wordsMissed.filter((w) => !got.includes(w)) });
    playSfx(won.length === batch.length ? 'perfect' : 'complete', s.sound);
    setSummary({ right: won.length, total: batch.length, xp });
  };
  const next = () => { setResult(null); if (i + 1 < batch.length) setI(i + 1); else finishRound(); };
  const nextRound = () => { setRound(round + 1); setI(0); setGot([]); setResult(null); setSummary(null); };

  if (summary) {
    const more = round + 1 < rounds;
  return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <LinearGradient colors={['#FDB07E', '#F7836F']} style={{ paddingTop: ins.top, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, paddingBottom: 46, alignItems: 'center' }}>
          <Mascot k={L.img.done} width="70%" />
          <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800', marginTop: -14 }}>{ko(nl) ? `${round + 1}라운드 끝!` : `Round ${round + 1} done!`}</Text>
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', marginTop: 4 }}>{ko(nl) ? `${summary.total}문제 중 ${summary.right}개 정답` : `${summary.right} of ${summary.total} right`}</Text>
        </LinearGradient>
        <Card style={{ marginHorizontal: 18, marginTop: -28, padding: 16, alignItems: 'center' }}>
          <CountUp to={summary.xp} prefix="+" style={{ fontSize: 26, fontWeight: '800', color: C.text }} />
          <Text style={{ fontSize: 12, color: C.sub }}>XP</Text>
          <Text style={{ color: C.sub, marginTop: 8, textAlign: 'center' }}>{ko(nl) ? `남은 복습 단어 ${cp.wordsMissed.length}개` : `${cp.wordsMissed.length} words left to review`}</Text>
        </Card>
        <View style={{ flex: 1 }} />
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), gap: 10 }}>
          {more ? <CTA label={ko(nl) ? `다음 라운드 (${round + 2}/${rounds})` : `Next round (${round + 2}/${rounds})`} arrow={false} onPress={nextRound} /> : null}
          <CTA label={ko(nl) ? '코스 지도로' : 'Back to the map'} arrow={false} onPress={() => nav.reset({ name: 'daily' })} />
        </View>
      </View>
    );
  }

  return (
    <Screen>
      <View style={{ paddingHorizontal: 18, paddingTop: 6 }}>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13.5 }}>{ko(nl) ? '복습 게임' : 'Review game'} · {ko(nl) ? `${round + 1}라운드` : `Round ${round + 1}/${rounds}`}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={(i + (result ? 1 : 0)) / batch.length} style={{ flex: 1, marginLeft: 12 }} />
        </View>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingBottom: 12 }} key={`${round}-${i}`}>
        <QuizView q={cur} p={p} nl={nl} locked={!!result} onAnswer={answer} />
      </ScrollView>
      {result ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          <Feedback ok={result.ok} nl={nl} answer={result.answer} />
          <CTA label="Continue" arrow={false} onPress={next} />
        </View>
      ) : null}
    </Screen>
  );
}

/* ---------- the 104-week map ---------- */
/* ---------- winding week map: each week is a node on a zigzag road ---------- */
export const WM_NODE = 104; // width of a node picture
const WM_SOON = 3; // placeholder weeks shown after the last one with content

/** The day to open for a week: the first open day not yet done, else the first open day to review. */
export function firstOpenDay(p: Pack, st: ReturnType<typeof courseState>, wk: number): PDay | null {
  const days = daysOfWeek(p, wk);
  return days.find((x) => st.isOpen(x) && !st.doneSet.has(x.id)) ?? days.find((x) => st.isOpen(x)) ?? null;
}

/** A number that counts up from 0 to `to`, for the XP on the finish screen. */
function CountUp({ to, prefix = '', style }: { to: number; prefix?: string; style: object }) {
  const [v] = useState(() => new Animated.Value(0));
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = v.addListener(({ value }) => setShown(Math.round(value)));
    const run = Animated.timing(v, { toValue: to, duration: 1100, useNativeDriver: false });
    run.start();
  return () => { v.removeListener(id); run.stop(); };
  }, [to, v]);
  return <Text style={style}>{prefix}{shown}</Text>;
}

const BURST_COLORS = ['#F7836F', '#FDB07E', '#F3C969', '#7CC4A4', '#8FB8F0', '#E98BB5'];
/** Confetti: dots fly out from the centre and fade, once, when the finish screen opens. */
function Burst() {
  const [dots] = useState(() => Array.from({ length: 22 }, (_, i) => ({
    angle: (i / 22) * Math.PI * 2 + (i % 3) * 0.13, // spread evenly, a little uneven
    dist: 90 + ((i * 37) % 90),
    color: BURST_COLORS[i % BURST_COLORS.length],
    t: new Animated.Value(0),
  })));
  useEffect(() => {
    const anims = dots.map((d, i) => Animated.timing(d.t, { toValue: 1, duration: 900, delay: i * 12, useNativeDriver: true }));
    Animated.parallel(anims).start();
  }, [dots]);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 80, alignItems: 'center' }}>
      {dots.map((d, i) => (
        <Animated.View key={i} style={{
          position: 'absolute', width: 9, height: 9, borderRadius: 5, backgroundColor: d.color,
          opacity: d.t.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
          transform: [
            { translateX: d.t.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(d.angle) * d.dist] }) },
            { translateY: d.t.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(d.angle) * d.dist] }) },
            { scale: d.t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.4, 1.2, 0.6] }) },
          ],
        }} />
      ))}
    </View>
  );
}

/** Gently breathes while `on` is true, like the current step on the lesson path. */
export function WeekPulse({ on, children }: { on: boolean; children: React.ReactNode }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!on) return;
    const l = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]));
    l.start();
  return () => l.stop();
  }, [on, v]);
  return <Animated.View style={{ transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) }] }}>{children}</Animated.View>;
}

const CP_ROW = 128; // vertical distance between the six day nodes of one chapter
const CP_TOP = 64; // room above the first node for the panda
// macaron nodes in path order: five lessons, then the crowned test
const MACS = { zh: ['mac_1', 'mac_2', 'mac_3', 'mac_4', 'mac_5', 'mac_6'], ja: ['ja_mac_1', 'ja_mac_2', 'ja_mac_3', 'ja_mac_4', 'ja_mac_5', 'ja_mac_6'] } as const;
/** The macaron of the i-th node; the Japanese ones carry a cherry blossom. */
export const macImg = (tl: TL | null, i: number) => MACS[tl === 'ja' ? 'ja' : 'zh'][i % 6];
export const PANDA_W = 58;

/** The cheering mascot (panda, or Shiba for Japanese) that stands on your current node, hopping gently. */
export function PandaHop() {
  const { s } = useStore();
  const [v] = useState(() => new Animated.Value(0));
  const [pop] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true }).start();
    const l = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 420, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 420, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      Animated.delay(700),
    ]));
    l.start();
  return () => l.stop();
  }, [v, pop]);
  return (
    <Animated.View pointerEvents="none" style={{ transform: [{ scale: pop }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] }}>
      <Img k={s.tl === 'ja' ? 'ja_shiba_hop' : 'panda_cheer'} width={PANDA_W} />
    </Animated.View>
  );
}

/** Name of a checkpoint test: "복습 시험 · 챕터 1–3" or "회화 1단계 총정리 시험". */
export function testTitle(c: Checkpoint, tl: Parameters<typeof bandLabel>[0], nl: NL, goal: 'exam' | 'conversation'): string {
  if (c.title) return c.title[nl];
  if (c.kind === 'mini') {
    const p = packOf(tl);
    const first = p ? weekTheme(p, c.lo)?.[nl] : null;
    const last = p ? weekTheme(p, c.hi)?.[nl] : null;
    if (first && last) return ko(nl) ? `복습 시험 · ${first} ~ ${last}` : `Review · ${first} – ${last}`;
    if (first) return ko(nl) ? `복습 시험 · ${first}` : `Review · ${first}`;
    return ko(nl) ? '복습 시험' : 'Review test';
  }
  const lvl = c.band === 0 ? (ko(nl) ? '입문' : 'Basics') : bandLabel(tl, c.band, nl, goal);
  return ko(nl) ? `${lvl} 총정리 시험` : `${lvl} level test`;
}

/** The test row that follows a group of chapters on the map. */
function TestRow({ c, st, nl, status: given }: { c: Checkpoint; st?: ReturnType<typeof courseState>; nl: NL; status?: 'locked' | 'ready' | 'passed' | 'optional' }) {
  const nav = useNav();
  const { s } = useStore();
  const { tl } = useCourseProgress();
  const status = given ?? st!.testStatus(c);
  const ready = status === 'ready', passed = status === 'passed', locked = status === 'locked';
  const sub = ko(nl)
    ? `${c.size}문제 · ${c.maxWrong}개까지 틀려도 통과${passed ? ' · 통과 ✓' : ready ? ' · 지금 볼 수 있어요' : locked ? ' · 앞 챕터를 끝내면 열려요' : ''}`
    : `${c.size} questions · pass with up to ${c.maxWrong} wrong${passed ? ' · passed ✓' : ready ? ' · ready now' : locked ? ' · finish the chapters first' : ''}`;
  return (
    <Pressable disabled={locked} onPress={() => nav.push({ name: 'dailyTest', id: c.id })}
      style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11, backgroundColor: ready ? C.coralSoft : passed ? '#EEF8F1' : '#F6EFEC', borderWidth: ready ? 1.5 : 0, borderColor: C.coral }}>
      <View style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: passed ? C.green : ready ? C.coral : '#E4D8D3' }}>
        <Ionicons name={passed ? 'checkmark' : locked ? 'lock-closed' : c.kind === 'band' ? 'trophy' : 'document-text'} size={17} color="#fff" />
      </View>
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={{ fontSize: 14.5, fontWeight: '800', color: locked ? C.sub : C.text }}>{testTitle(c, tl, nl, s.goal === 'exam' ? 'exam' : 'conversation')}</Text>
        <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{sub}</Text>
      </View>
      {!locked ? <Ionicons name="chevron-forward" size={18} color={C.sub} /> : null}
    </Pressable>
  );
}
const testsAfter = (wk: number, tl: TL) => checkpointsFor(tl).filter((c) => c.hi === wk).sort((a, b) => (a.kind === 'mini' ? -1 : 1) - (b.kind === 'mini' ? -1 : 1));

/* ---------- exam map (HSK, JLPT): the same layout as the daily course (levels > chapters of six lesson nodes, tests between) ---------- */
/** The exam track of the language being learned. */
const trackOf = (s: { tl: TL | null }) => EXAM_TRACK[examTl(s)];
const examTl = (s: { tl: TL | null }): ExamTL => (s.tl === 'ja' ? 'ja' : 'zh');
const lessonDone = (s: { progress: Record<string, number>; tl: TL | null }, i: number) => (s.progress[`${trackOf(s).ck}.${trackOf(s).units[i].id}`] ?? 0) >= 6;

function HskChapterPath({ ch, cur, open, onToggle, nl }: { ch: HskChapter; cur: number; open: boolean; onToggle: () => void; nl: NL }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const nav = useNav();
  const { s, set } = useStore();
  const [w, setW] = useState(0);
  const idxs = Array.from({ length: ch.to - ch.from }, (_, k) => ch.from + k);
  const { units, ck } = trackOf(s);
  const doneN = idxs.filter((i) => lessonDone(s, i)).length;
  const current = cur >= ch.from && cur < ch.to;
  const H = CP_TOP + idxs.length * CP_ROW + 10;
  const pos = (k: number) => ({ x: w * (k % 2 ? (w > 600 ? 0.66 : 0.7) : (w > 600 ? 0.34 : 0.3)), y: CP_TOP + k * CP_ROW + 38 });
  return (
    <View style={{ marginTop: 10 }}>
      <Pressable onPress={onToggle} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: current ? '#fff' : 'transparent', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: current ? '800' : '700', color: current ? C.coralText : C.text }}>{units[ch.from]?.title[nl] ?? (ko(nl) ? `주제 ${ch.n}` : `Topic ${ch.n}`)}</Text>
          <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{ko(nl) ? `${doneN} / ${idxs.length} 완료` : `${doneN} / ${idxs.length} done`}</Text>
        </View>
        {current ? <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText, marginRight: 8 }}>{ko(nl) ? '지금 여기' : 'You are here'}</Text> : null}
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
      </Pressable>
      {open ? (
        <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginHorizontal: 12, height: H }}>
          {w ? (
            <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
              {idxs.slice(0, -1).map((i, k) => {
                const a = pos(k), b = pos(k + 1), mx = (a.x + b.x) / 2;
                return <Path key={i} d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} stroke={lessonDone(s, i) ? '#F3A497' : '#EDCDBB'} strokeWidth={5} strokeLinecap="round" fill="none" />;
              })}
            </Svg>
          ) : null}
          {w ? idxs.map((i, k) => {
            const pt = pos(k);
            const done = lessonDone(s, i), lessonOpen = isOpen(units, i, ck, s, isAdmin), isNext = i === cur;
            const dStep = s.progress[`${ck}.${units[i].id}`] ?? 0;
  return (
              <Tap key={units[i].id} onPress={lessonOpen ? () => { set({ unit: { ...s.unit, [ck]: i } }); nav.push({ name: 'lesson', step: dStep >= 6 ? 0 : dStep }); } : undefined} style={{ position: 'absolute', top: pt.y - 42, left: pt.x - 75, width: 150, alignItems: 'center' }}>
                <WeekPulse on={isNext}>
                  <View style={{ opacity: lessonOpen ? 1 : 0.55 }}>
                    <Img k={macImg(s.tl, k)} width={WM_NODE} />
                    {done ? <Ionicons name="checkmark-circle" size={26} color={C.green} style={{ position: 'absolute', right: -4, bottom: 0, backgroundColor: '#fff', borderRadius: 13 }} /> : null}
                    {!lessonOpen ? <Ionicons name="lock-closed" size={18} color="#9C918D" style={{ position: 'absolute', right: 0, bottom: 2 }} /> : null}
                  </View>
                </WeekPulse>
                {isNext ? <View pointerEvents="none" style={{ position: 'absolute', top: -30, left: (150 - PANDA_W) / 2 }}><PandaHop /></View> : null}
                <Text numberOfLines={2} style={{ fontSize: 13, fontWeight: isNext ? '800' : '600', color: isNext ? C.coralText : lessonOpen ? C.text : C.sub, textAlign: 'center', marginTop: 2 }}>{isNext ? `${ko(nl) ? '오늘' : 'Today'} · ${units[i].title[nl]}` : units[i].title[nl]}</Text>
              </Tap>
            );
          }) : null}
        </View>
      ) : null}
    </View>
  );
}

function HskCourse({ nl, cur, passed, kanaFirst }: { nl: NL; cur: number; passed: string[]; kanaFirst?: boolean }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s } = useStore();
  const nav = useNav();
  const tl = examTl(s);
  const levels = examMap(tl);
  const curLevel = Math.max(0, levels.findIndex((lv) => cur >= lv.from && cur <= lv.to));
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [chSel, setChSel] = useState<number | null | undefined>(undefined); // chapter start index; undefined = the current chapter
  const chIsOpen = (ch: HskChapter) => (chSel === undefined ? cur >= ch.from && cur < ch.to : chSel === ch.from);
  const status = (c: Checkpoint) => {
    if (passed.includes(c.id)) return 'passed' as const;
    for (let i = c.lo; i <= c.hi; i++) if (!lessonDone(s, i)) return isAdmin ? 'optional' as const : 'locked' as const;
    return 'ready' as const;
  };
  return (
    <View>
      {s.tl === 'ja' ? <KanaCourseSection defaultOpen={!!kanaFirst} /> : null}
      {levels.map((lv, li) => {
        const isOpen = expanded[li] ?? (!kanaFirst && li === curLevel);
        const chCount = lv.chapters.length;
        const cefr = cefrForExamLabel(lv.label);
        const bandTest = lv.tests.find((t) => t.kind === 'band');
        const levelPassed = !!bandTest && passed.includes(bandTest.id);
        const levelKey = `${tl}:exam:${lv.label}`;
        const issued = (s.certificates ?? []).some((x) => x.levelKey === levelKey);
  return (
          <View key={lv.label} style={{ marginTop: 18 }}>
            <Pressable onPress={() => setExpanded({ ...expanded, [li]: !isOpen })} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1, borderColor: C.lineSoft }}>
              <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: cefr.bg, borderWidth: 1, borderColor: cefr.color, marginRight: 9 }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: cefr.color }}>{cefr.cefr}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>{lv.label} · {ko(nl) ? cefr.ko : cefr.en} ({ko(nl) ? `${chCount}챕터` : `${chCount} ch`})</Text>
                <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>{cefr.summary[nl]}</Text>
              </View>
              {levelPassed || isAdmin ? (
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation?.();
                    nav.push({
                      name: 'certificates',
                      claim: {
                        tl, track: 'exam', cefr: cefr.cefr, levelKey,
                        levelTitleKo: `${lv.label} · ${cefr.ko}`, levelTitleEn: `${lv.label} · ${cefr.en}`,
                        summaryKo: cefr.summary.ko, summaryEn: cefr.summary.en,
                      },
                    });
                  }}
                  style={{ backgroundColor: issued ? C.greenBg : '#FDF6E3', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5, marginRight: 6 }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '800', color: issued ? C.green : '#9A6B16' }}>{issued ? '✓ 수료증' : '🏆 수료증'}</Text>
                </Pressable>
              ) : null}
              <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
            </Pressable>
            {isOpen ? (
              <View>
                {lv.chapters.map((ch) => (
                  <View key={ch.from}>
                    <HskChapterPath ch={ch} cur={cur} nl={nl} open={chIsOpen(ch)} onToggle={() => setChSel(chIsOpen(ch) ? null : ch.from)} />
                    {lv.tests.filter((c) => c.hi === ch.to - 1).map((c) => <TestRow key={c.id} c={c} nl={nl} status={status(c)} />)}
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

// One chapter (week) on the course map: a header you can open, and inside it the six day nodes
// (five lessons and the test) on a winding path. Only the current chapter starts open.
function ChapterPath({ p, st, wk, nl, current, open, onToggle }: { p: Pack; st: ReturnType<typeof courseState>; wk: number; nl: NL; current: boolean; open: boolean; onToggle: () => void }) {
  const nav = useNav();
  const [w, setW] = useState(0);
  const days = daysOfWeek(p, wk);
  const content = days.length > 0;
  const doneN = days.filter((x) => st.doneSet.has(x.id)).length;
  const weekOpen = wk < st.openThrough || days.some((x) => st.isOpen(x));
  const locked = !content || !weekOpen;
  const H = CP_TOP + days.length * CP_ROW + 10;
  const pos = (i: number) => ({ x: w * (i % 2 ? (w > 600 ? 0.66 : 0.7) : (w > 600 ? 0.34 : 0.3)), y: CP_TOP + i * CP_ROW + 38 });
  return (
    <View style={{ marginTop: 10 }}>
      <Pressable onPress={content ? onToggle : undefined} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: current ? '#fff' : 'transparent', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: current ? '800' : '700', color: current ? C.coralText : locked ? C.sub : C.text }}>{content ? weekTheme(p, wk)?.[nl] ?? '' : ko(nl) ? '준비 중' : 'Coming soon'}</Text>
          {content ? <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{ko(nl) ? `${doneN} / ${days.length} 완료` : `${doneN} / ${days.length} done`}</Text> : null}
        </View>
        {current ? <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText, marginRight: 8 }}>{ko(nl) ? '지금 여기' : 'You are here'}</Text> : null}
        {content ? <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} /> : <Ionicons name="time-outline" size={16} color={C.muted} />}
      </Pressable>
      {open && content ? (
        <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginHorizontal: 12, height: H }}>
          {w ? (
            <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
              {days.slice(0, -1).map((x, i) => {
                const a = pos(i), b = pos(i + 1), mx = (a.x + b.x) / 2;
                return <Path key={x.id} d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} stroke={st.doneSet.has(x.id) ? '#F3A497' : '#EDCDBB'} strokeWidth={5} strokeLinecap="round" fill="none" />;
              })}
            </Svg>
          ) : null}
          {w ? days.map((x, i) => {
            const pt = pos(i);
            const done = st.doneSet.has(x.id), dayOpen = st.isOpen(x), isNext = st.next?.id === x.id, isTest = i === days.length - 1;
            const label = isTest ? (ko(nl) ? '정리 시험' : 'Review test') : dayTitle(x, nl);
  return (
              <Tap key={x.id} onPress={dayOpen ? () => nav.push({ name: 'day', id: x.id }) : () => nav.push({ name: 'dailySkip', week: wk })} style={{ position: 'absolute', top: pt.y - 42, left: pt.x - 75, width: 150, alignItems: 'center' }}>
                <WeekPulse on={isNext}>
                  <View style={{ opacity: dayOpen ? 1 : 0.55 }}>
                    <Img k={macImg(p.lang, i)} width={WM_NODE} />
                    {done ? <Ionicons name="checkmark-circle" size={26} color={C.green} style={{ position: 'absolute', right: -4, bottom: 0, backgroundColor: '#fff', borderRadius: 13 }} /> : null}
                    {!dayOpen ? <Ionicons name="lock-closed" size={18} color="#9C918D" style={{ position: 'absolute', right: 0, bottom: 2 }} /> : null}
                  </View>
                </WeekPulse>
                {isNext ? <View pointerEvents="none" style={{ position: 'absolute', top: -30, left: (150 - PANDA_W) / 2 }}><PandaHop /></View> : null}
                <Text numberOfLines={2} style={{ fontSize: 13, fontWeight: isNext ? '800' : '600', color: isNext ? C.coralText : dayOpen ? C.text : C.sub, textAlign: 'center', marginTop: 2 }}>{isNext ? `${ko(nl) ? '오늘' : 'Today'} · ${label}` : label}</Text>
              </Tap>
            );
          }) : null}
        </View>
      ) : null}
    </View>
  );
}

/** Home: the path of the chapter being studied. The button unfolds the whole course in place and folds it again. */
export function HomeRoad({ p, st, nl, kanaFirst }: { p: Pack; st: ReturnType<typeof courseState>; nl: NL; kanaFirst?: boolean }) {
  const { s } = useStore();
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(true);
  const cur = hskCur(s);
  const hsk = s.goal === 'exam' && hasExamMap(s.tl) ? examMap(s.tl).flatMap((lv) => lv.chapters).find((ch) => cur >= ch.from && cur < ch.to) : undefined;
  const toggle = (
    <Pressable onPress={() => setAll(!all)} accessibilityRole="button" accessibilityState={{ expanded: all }}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 10, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: C.coralSoft }}>
      <Text style={{ fontSize: 13.5, fontWeight: '700', color: C.coralText, marginRight: 6 }}>{all ? (ko(nl) ? '접기' : 'Fold') : ko(nl) ? '전체 코스 펼치기' : 'Unfold the whole course'}</Text>
      <Ionicons name={all ? 'chevron-up' : 'chevron-down'} size={17} color={C.coralText} />
    </Pressable>
  );
  return (
    <View style={{ paddingHorizontal: 12, paddingBottom: 6 }}>
      {toggle}
      {all ? (
        <>
          <CourseMap p={p} st={st} nl={nl} home kanaFirst={kanaFirst} />
          {toggle}
        </>
      ) : kanaFirst ? <KanaCurrentRoad />
        : hsk ? <HskChapterPath ch={hsk} cur={cur} nl={nl} open={open} onToggle={() => setOpen(!open)} />
        : <ChapterPath p={p} st={st} wk={st.next?.week ?? 1} nl={nl} current open={open} onToggle={() => setOpen(!open)} />}
    </View>
  );
}

function WeekDays({ p, st, w, nl }: { p: Pack; st: ReturnType<typeof courseState>; w: number; nl: NL }) {
  const nav = useNav();
  const { s } = useStore();
  const lessonLabels = hasExamMap(s.tl);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
      {daysOfWeek(p, w).map((x, _i, all) => {
        const done = st.doneSet.has(x.id), open = st.isOpen(x), isNext = st.next?.id === x.id;
  return (
          <Pressable key={x.id} disabled={!open} onPress={() => nav.push({ name: 'day', id: x.id })} style={{ alignItems: 'center' }}>
            <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.coral : isNext ? '#fff' : open ? '#FFF6F3' : '#F1EBE9', borderWidth: isNext ? 3 : 1.5, borderColor: done ? C.coral : open ? C.coral : '#E6DDDA' }}>
              {done ? <Ionicons name="checkmark" size={20} color="#fff" /> : open ? <Text style={{ fontWeight: '800', color: C.coralText }}>{x.day === all[all.length - 1].day ? '★' : lessonLabels ? `L${x.day}` : x.day}</Text> : <Ionicons name="lock-closed" size={14} color={C.muted} />}
            </View>
            <Text style={{ fontSize: 10.5, color: isNext ? C.coralText : C.sub, marginTop: 3, fontWeight: isNext ? '700' : '400' }}>{isNext ? (ko(nl) ? '오늘' : 'Today') : x.day === all[all.length - 1].day ? (ko(nl) ? '모의' : 'Mock') : lessonLabels ? `L${x.day}` : `D${x.day}`}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// Round profile for the chat mission: a fixed panda per speaker name, a 3D tiger cub with a coral ring for the learner.
// Each one pops in when its line appears, then keeps a gentle bob and tilt.
const AV = 46;
const FACES = {
  study: { k: 'study_zh', w: 54, l: -4, t: 0 },
  listen: { k: 'listen_zh', w: 84, l: -15, t: -15 },
  mic: { k: 'mic_zh', w: 76, l: -11, t: -8 },
  tiger: { k: 'tiger_zh', w: 54, l: -4, t: -3 },
} as const;
const SHIBAS = [{ k: 'study_ja', w: 54, l: -4, t: 0 }, { k: 'listen_ja', w: 84, l: -15, t: -15 }, { k: 'mic_ja', w: 76, l: -11, t: -8 }] as const;
const PANDAS = [FACES.study, FACES.listen, FACES.mic];
export function SpeakerAvatar({ name, me = false }: { name: string; me?: boolean }) {
  const OTHER_FACES = useStore().s.tl === 'ja' ? SHIBAS : PANDAS;
  const face = me ? FACES.tiger : OTHER_FACES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % OTHER_FACES.length];
  const [pop] = useState(() => new Animated.Value(0));
  const [bob] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, tension: 150, useNativeDriver: true }).start();
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
  return () => loop.stop();
  }, [pop, bob]);
  return (
    <Animated.View
      style={{
        marginLeft: me ? 8 : 0,
        marginRight: me ? 0 : 8,
        transform: [
          { scale: pop },
          { translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) },
          { rotate: bob.interpolate({ inputRange: [0, 1], outputRange: ['-4deg', '4deg'] }) },
        ],
      }}
    >
      <View style={{ width: AV, height: AV, borderRadius: AV / 2, overflow: 'hidden', backgroundColor: '#FFF4F0', borderWidth: 2, borderColor: me ? C.coral : '#fff', ...shadow }}>
        <Img k={face.k} width={face.w} style={{ position: 'absolute', left: face.l - 2, top: face.t - 2 }} />
      </View>
    </Animated.View>
  );
}


/** The whole course: levels that fold, chapters inside them and the tests between. `home` leaves out the "studying now" card. */
function CourseMap({ p, st, nl, home, kanaFirst }: { p: Pack; st: ReturnType<typeof courseState>; nl: NL; home?: boolean; kanaFirst?: boolean }) {
  const { isAdmin } = useAuth();
  const { s } = useStore();
  const { cp, tl } = useCourseProgress();
  const nav = useNav();
  const bw = bandWeeksOf(tl);
  const tw = totalWeeksOf(tl);
  const bands = bw.map((lo, b) => ({ b, lo, hi: (bw[b + 1] ?? tw + 1) - 1 }));
  // Only the band you are in is open; the others fold away and can be opened with their header.
  const cw = st.next?.week ?? 1;
  const curBand = bands.find(({ lo, hi }) => cw >= lo && cw <= hi)?.b ?? 0;
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [chSel, setChSel] = useState<number | null | undefined>(undefined);
  const chIsOpen = (wk: number) => (chSel === undefined ? wk === cw : chSel === wk);
  const reach = Math.max(...p.weeks, st.openThrough) + WM_SOON;
  // Exam goal on Chinese or Japanese: the exam lesson track is the source, not the 104-week daily plan.
  if (s.goal === 'exam' && hasExamMap(tl)) return <HskCourse nl={nl} cur={hskCur(s)} passed={cp.testsPassed} kanaFirst={kanaFirst} />;
  return (
    <View>
      {tl === 'ja' ? <KanaCourseSection defaultOpen={!!kanaFirst} /> : null}
      {bands.map(({ b, lo, hi }) => {
        const isOpen = expanded[b] ?? (!kanaFirst && b === curBand);
        const chCount = hi - lo + 1;
        const lv = cefrByBand(b);
        const inBand = cw >= lo && cw <= hi;
        const nextW = cw + 1;
        const canSkipNext = inBand && nextW <= hi && nextW > st.openThrough && !daysOfWeek(p, nextW).every((x) => st.doneSet.has(x.id));
        const levelPassed = cp.testsPassed.includes(`band-${b}`);
        const levelKey = `${tl}:speak:band-${b}`;
        const issued = (s.certificates ?? []).some((x) => x.levelKey === levelKey);
  return (
          <View key={b} style={{ marginTop: 18 }}>
            <Pressable onPress={() => setExpanded({ ...expanded, [b]: !isOpen })} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1, borderColor: C.lineSoft }}>
              <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: lv.bg, borderWidth: 1, borderColor: lv.color, marginRight: 9 }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: lv.color }}>{lv.cefr}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>
                  {ko(nl) ? `${lv.ko} · ${lv.en.split(' / ')[0]}` : lv.en} ({ko(nl) ? `${chCount}챕터` : `${chCount} ch`})
                </Text>
                <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>{lv.summary[nl]}</Text>
              </View>
              {levelPassed || isAdmin ? (
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation?.();
                    nav.push({
                      name: 'certificates',
                      claim: {
                        tl, track: 'speak', cefr: lv.cefr, levelKey,
                        levelTitleKo: `${lv.ko} (${lv.cefr})`, levelTitleEn: lv.en,
                        summaryKo: lv.summary.ko, summaryEn: lv.summary.en,
                      },
                    });
                  }}
                  style={{ backgroundColor: issued ? C.greenBg : '#FDF6E3', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5, marginRight: 6 }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '800', color: issued ? C.green : '#9A6B16' }}>{issued ? '✓ 수료증' : '🏆 수료증'}</Text>
                </Pressable>
              ) : null}
              <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
            </Pressable>
            {isOpen ? (
              <View>
                {lo <= reach ? (
                  <View>
                    {Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((wk) => wk <= reach).map((wk) => (
                      <View key={wk}>
                        <ChapterPath p={p} st={st} wk={wk} nl={nl} current={wk === cw} open={chIsOpen(wk)} onToggle={() => setChSel(chIsOpen(wk) ? null : wk)} />
                        {testsAfter(wk, tl).map((c) => <TestRow key={c.id} c={c} st={st} nl={nl} />)}
                      </View>
                    ))}
                  </View>
                ) : (
                  <View style={{ marginTop: 12, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#E6D6D0', padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="time-outline" size={16} color={C.muted} />
                    <Text style={{ color: C.sub, marginLeft: 8, flex: 1 }}>{ko(nl) ? '콘텐츠 준비 중' : 'Coming soon'}</Text>
                  </View>
                )}
                {inBand && !home ? (
                  <Card style={{ padding: 16, marginTop: 6 }}>
                    <Text style={{ fontSize: 12.5, color: C.sub }}>{ko(nl) ? '지금 공부하는 중' : 'Studying now'}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 2 }}>{weekTheme(p, cw)?.[nl]}</Text>
                    <WeekDays p={p} st={st} w={cw} nl={nl} />
                  </Card>
                ) : null}
                {canSkipNext ? (
                  <Pressable onPress={() => nav.push({ name: 'dailySkip', week: nextW })} style={{ marginTop: 10, backgroundColor: C.coralSoft, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Text style={{ color: C.text, fontWeight: '700', flex: 1, marginRight: 10 }}>{weekTheme(p, nextW)?.[nl] ?? ''}</Text>
                      <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 12.5 }}>⚡ {ko(nl) ? '여기로 건너뛰기' : 'Jump here'}</Text>
                    </View>
                    <Text style={{ color: C.sub, fontSize: 13, lineHeight: 20, marginTop: 8 }}>{daysOfWeek(p, nextW).map((x) => dayTitle(x, nl)).join(' · ')}</Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
const hskCur = (s: { unit?: Record<string, number>; tl: TL | null }) => Math.min(s.unit?.[trackOf(s).ck] ?? 0, trackOf(s).units.length - 1);

export function DailyCourseScreen() {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s } = useStore();
  const { cp, tl } = useCourseProgress();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl);
  const st = p ? courseState(p, cp.dayDone, cp.startWeek, cp.skipTo, cp.testsPassed, isAdmin) : null;
  const doneCount = cp.dayDone.length;
  // Exam goal on Chinese or Japanese: the exam lesson track is the source, not the 104-week daily plan.
  const examZh = s.goal === 'exam' && hasExamMap(tl);
  const examTotal = trackOf(s).units.length;
  const examDone = Math.min(s.unit?.[trackOf(s).ck] ?? 0, examTotal);
  const totalLessons = totalWeeksOf(tl) * 6;
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 6 }}>
        <RoundIcon name="chevron-back" size={36} onPress={nav.back} />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={{ fontSize: 13, color: C.sub }}>{L.sub} · {s.goal === 'exam' ? (ko(nl) ? '시험 준비' : 'Exam prep') : ko(nl) ? '일상 회화' : 'Conversation'}</Text>
          <Text style={{ fontSize: 21, fontWeight: '800', color: C.text }}>{s.goal === 'exam' ? (examZh ? `${trackOf(s).name} ${ko(nl) ? '시험' : 'exam'}` : ko(nl) ? '시험 준비 레슨' : 'Exam prep lessons') : ko(nl) ? '회화 레슨' : 'Conversation lessons'}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 50 }}>
        <Card style={{ padding: 16, flexDirection: 'row', alignItems: 'center' }}>
          <Mascot k={L.img.peek} width={78} bob={false} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: C.text }}>{cp.placementLabel ? `${ko(nl) ? '내 레벨' : 'My level'}: ${cp.placementLabel}` : ko(nl) ? '처음부터 시작' : 'Starting from scratch'}</Text>
            <Text style={{ fontSize: 13, color: C.sub, marginTop: 3 }}>{examZh ? (ko(nl) ? `완료한 수업 ${examDone}개 · 전체 ${Math.ceil(examTotal / 6)}챕터 (${examTotal}레슨)` : `${examDone} lessons done · ${Math.ceil(examTotal / 6)} chapters (${examTotal} lessons)`) : ko(nl) ? `완료한 수업 ${doneCount}개 · 전체 ${totalWeeksOf(tl)}챕터 (${totalLessons}레슨)` : `${doneCount} lessons done · ${totalWeeksOf(tl)} chapters (${totalLessons} lessons)`}</Text>
            <Progress value={examZh ? examDone / examTotal : doneCount / totalLessons} style={{ marginTop: 8 }} />
          </View>
        </Card>
        {p && cp.wordsMissed.length ? (
          <Pressable onPress={() => nav.push({ name: 'dailyReview' })} style={{ marginTop: 14 }}>
            <Card style={{ padding: 14, flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.coralSoft, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="game-controller" size={22} color={C.coralText} /></View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text }}>{ko(nl) ? '복습 게임' : 'Review game'} · {ko(nl) ? `${cp.wordsMissed.length}단어` : `${cp.wordsMissed.length} words`}</Text>
                <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{ko(nl) ? '틀린 단어를 5개씩 풀어요 · 맞힌 만큼 XP' : 'Missed words, 5 at a time · XP for each right answer'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={C.muted} />
            </Card>
          </Pressable>
        ) : null}
        {!p ? (
          <Card style={{ padding: 16, marginTop: 14 }}>
            <Text style={{ color: C.text, fontSize: 15, fontWeight: '600' }}>{ko(nl) ? `${L.sub.split(' · ')[0]} 코스 콘텐츠는 준비 중이에요.` : 'Course content for this language is coming soon.'}</Text>
            <Text style={{ color: C.sub, marginTop: 4 }}>{ko(nl) ? '지금은 1단원(카페)으로 연습할 수 있어요.' : 'You can practise unit 1 (café) for now.'}</Text>
            <CTA label={ko(nl) ? '1단원 하러 가기' : 'Go to unit 1'} onPress={() => nav.push({ name: 'lesson', step: 0 })} style={{ marginTop: 12 }} />
          </Card>
        ) : (
          <View>
            <CourseMap p={p} st={st!} nl={nl} kanaFirst={lettersFirst(s)} />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

/* ---------- skip test: pass 8 of 10 to open everything up to `week` ---------- */
export function DailySkipScreen({ week }: { week: number }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s } = useStore();
  const { cp, setCp, tl, track } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { height } = useScreenSize();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl)!;
  const from = courseState(p, cp.dayDone, cp.startWeek, cp.skipTo, cp.testsPassed, isAdmin).openThrough;
  const items = useMemo(() => shuffle(itemsForWeeks(tl, Math.min(from, week - 1), week, track)).slice(0, 10), [week]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const it = items[i];
  const opts = useMemo(() => (it ? shuffle(it.opts.map((g, k) => ({ g, sub: it.subs?.[k], ok: k === 0 }))) : []), [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (it?.listen) say(it.t, L.tts); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const PASS = Math.ceil(items.length * 0.8);
  useLayoutEffect(() => { stopAllSpeech(); }, [i]);

  useEffect(() => { if (!it) playSfx(right >= PASS ? 'perfect' : 'fail', s.sound); }, [it]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!it) {
    const ok = right >= PASS;
    const pick = (g: G) => (ko(nl) ? g.ko : g.en);
    const pct = items.length ? Math.round((right / items.length) * 100) : 0;
    const stats: { icon: keyof typeof Ionicons.glyphMap; c: string; v: string; l: string }[] = [
      { icon: 'checkmark-circle', c: C.orange, v: `${right}/${items.length}`, l: ko(nl) ? '정답' : 'Correct' },
      { icon: 'disc', c: '#F0546A', v: `${pct}%`, l: ko(nl) ? '정확도' : 'Accuracy' },
      { icon: 'flame', c: '#F0546A', v: `${s.streak}`, l: ko(nl) ? '연속 학습' : 'Day streak' },
    ];
  return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={ok ? L.img.done : L.img.peek} maxH={height * 0.36} />
        {ok ? <Burst /> : null}
        <Text style={{ fontSize: 25, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: -22, paddingHorizontal: 12 }}>{ok ? (ko(nl) ? '건너뛰기 성공!' : 'Jump unlocked!') : ko(nl) ? '조금만 더 연습해요' : 'Almost there'}</Text>
        <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 2, marginBottom: 12, paddingHorizontal: 16 }}>{ok ? (ko(nl) ? '여기까지 열렸어요' : 'Everything up to here is open') : (ko(nl) ? '지금 단원부터 시작해요' : 'Start from the current unit')}</Text>
        <View style={{ flexDirection: 'row', paddingHorizontal: 14 }}>
          {stats.map((x) => (
            <Card key={x.l} style={{ flex: 1, marginHorizontal: 4, paddingVertical: 10, paddingHorizontal: 12 }}>
              <Ionicons name={x.icon} size={18} color={x.c} />
              <Text style={{ fontSize: 21, fontWeight: '800', color: C.text, marginTop: 2 }}>{x.v}</Text>
              <Text style={{ fontSize: 12, color: C.sub }}>{x.l}</Text>
            </Card>
          ))}
        </View>
        {/* shrinks to fit the screen; the word list scrolls inside it when long */}
        <Card style={{ marginHorizontal: 18, marginTop: 12, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6, flexShrink: 1, minHeight: 0 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 4 }}>{ko(nl) ? '이번 테스트 단어' : 'Words in this test'}</Text>
          <ScrollView style={{ flexGrow: 0 }}>
            {items.map((x, k) => (
              <View key={k} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 18, fontWeight: '700', color: C.text }}>{x.t}</Text>
                  <Text style={{ fontSize: 13, color: C.sub }}>{x.r}{x.opts[0] ? ` · ${pick(x.opts[0])}` : ''}</Text>
                </View>
                <SpeakerBtn onPress={() => say(x.t, L.tts)} size={32} />
              </View>
            ))}
          </ScrollView>
        </Card>
        <View style={{ flex: 1 }} />
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 8 }}>
          <CTA label="Continue" arrow={false} onPress={() => { if (ok) setCp({ skipTo: week }); nav.reset({ name: 'daily' }); }} />
        </View>
      </View>
    );
  }
  return (
    <Screen>
      <View style={{ paddingHorizontal: 22, paddingTop: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={(i + (picked !== null ? 1 : 0)) / items.length} style={{ flex: 1, marginLeft: 12 }} />
        </View>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 10 }}>⚡ {ko(nl) ? `${weekTheme(p, week)?.[nl] ?? '다음 주제'} 건너뛰기 시험 · ${PASS}/${items.length} 이상 통과` : `Jump to ${weekTheme(p, week)?.en ?? 'next topic'} · pass ${PASS}/${items.length}`}</Text>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 22 }}>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{it.listen ? (ko(nl) ? '듣고 뜻을 고르세요' : 'Listen and choose the meaning') : ko(nl) ? '뜻을 고르세요' : 'Choose the meaning'}</Text>
        <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
          {it.listen ? <BigRound icon="volume-high" onPress={() => say(it.t, L.tts)} size={60} /> : null}
          {it.listen && picked === null && it.r ? <Text style={{ marginTop: 10, fontSize: 16, color: C.sub, letterSpacing: 0.5 }}>{it.r}</Text> : null}
          {!it.listen || picked !== null ? <View style={{ marginTop: it.listen ? 8 : 0 }}><Han text={it.t} py={it.r} size={it.t.length > 6 ? 22 : 30} /></View> : null}
        </Card>
        {opts.map((o, k) => (
          <Option key={`${i}-${k}`} n={k + 1} title={o.g[nl]} onPress={picked !== null ? undefined : () => { setPicked(k); playSfx(o.ok ? 'correct' : 'wrong', s.sound); if (o.ok) setRight(right + 1); }}
            state={picked === null ? 'idle' : o.ok ? 'correct' : k === picked ? 'wrong' : 'dim'} />
        ))}
      </ScrollView>
      {picked !== null ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          <CTA label="Continue" arrow={false} onPress={() => { setPicked(null); setI(i + 1); }} />
        </View>
      ) : null}
    </Screen>
  );
}

/** A checkpoint test: meanings of the words and sentences of its chapters, picked at random. Pass to open what comes next. */
export function DailyTestScreen({ id }: { id: string }) {
  const { s } = useStore();
  const { cp, setCp, tl } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const c = checkpointById(id, tl)!;
  const goal = s.goal === 'exam' ? 'exam' : 'conversation';
  const [attempt, setAttempt] = useState(0);
  const items = useMemo(() => shuffle(/^(hsk|jlpt)-/.test(id) ? examItems(id.startsWith('jlpt') ? 'ja' : 'zh', c.lo, c.hi + 1) : itemsForWeeks(tl, c.lo, c.hi + 1, 'exam')).slice(0, c.size), [id, attempt]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const it = items[i];
  const opts = useMemo(() => (it ? shuffle(it.opts.map((g, k) => ({ g, sub: it.subs?.[k], ok: k === 0 }))) : []), [i, attempt]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (it?.listen) say(it.t, L.tts); }, [i, attempt]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { stopAllSpeech(); }, [i]);
  const ok = wrong <= c.maxWrong;
  // save the result once, when the last question is answered
  useEffect(() => {
    if (it || !items.length) return;
    playSfx(ok ? 'perfect' : 'fail', s.sound);
    if (ok) setCp({ testsPassed: cp.testsPassed.includes(id) ? cp.testsPassed : [...cp.testsPassed, id] });
    else if (missedIds.length) setCp({ wordsMissed: [...new Set([...cp.wordsMissed, ...missedIds])] });
  }, [it]); // eslint-disable-line react-hooks/exhaustive-deps
  const retry = () => { setI(0); setWrong(0); setMissedIds([]); setPicked(null); setAttempt(attempt + 1); };

  if (!it) {
  return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <LinearGradient colors={ok ? ['#FDB07E', '#F7836F'] : ['#F3D9CF', '#EBC3B6']} style={{ borderBottomLeftRadius: 32, borderBottomRightRadius: 32, paddingBottom: 30 }}>
          <Mascot k={ok ? L.img.done : L.img.peek} width="100%" />
          <View style={{ alignItems: 'center', paddingHorizontal: 28, marginTop: 6 }}>
            <Text style={{ color: ok ? '#fff' : C.text, fontSize: 28, fontWeight: '800', textAlign: 'center' }}>{ok ? (ko(nl) ? '시험 통과!' : 'Test passed!') : ko(nl) ? '조금만 더 복습해요' : 'A little more review'}</Text>
            <View style={{ marginTop: 12, paddingHorizontal: 16, paddingVertical: 7, borderRadius: 999, backgroundColor: ok ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.5)' }}>
              <Text style={{ color: ok ? '#fff' : C.text, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>{ko(nl) ? `${items.length}문제 중 ${items.length - wrong}개 정답 · 틀린 문제 ${wrong}개 (${c.maxWrong}개까지 통과)` : `${items.length - wrong} of ${items.length} right · ${wrong} wrong (pass with up to ${c.maxWrong})`}</Text>
            </View>
          </View>
        </LinearGradient>
        <View style={{ paddingHorizontal: 24, marginTop: 22 }}>
          <Text style={{ fontSize: 16, color: C.sub, textAlign: 'center', lineHeight: 24 }}>
            {ok ? (ko(nl) ? '다음 챕터가 열렸어요. 계속 가 볼까요?' : 'The next chapter is open. Keep going!')
              : ko(nl) ? `틀린 단어 ${missedIds.length}개를 복습 게임에 넣었어요. 복습하고 다시 도전해요. 통과해야 다음 챕터가 열려요.` : `${missedIds.length} missed words went to the review game. Review, then try again — passing opens the next chapter.`}
          </Text>
        </View>
        <View style={{ flex: 1 }} />
        <View style={{ padding: 22, gap: 10 }}>
          {ok && c.kind === 'band' ? (
            <CTA
              label={ko(nl) ? '🏆 레벨 수료증 발급받기 (이름 입력)' : '🏆 Claim Level Certificate'}
              icon="ribbon"
              onPress={() => {
                const isExamCert = /^(hsk|jlpt)-/.test(id);
                const examLabel = isExamCert ? EXAM_TRACK[id.startsWith('jlpt') ? 'ja' : 'zh'].levels()[c.band]?.label ?? `Level ${c.band + 1}` : '';
                const cefr = isExamCert ? cefrForExamLabel(examLabel) : cefrByBand(c.band);
                const score = Math.round(((items.length - wrong) / Math.max(1, items.length)) * 100);
                nav.push({
                  name: 'certificates',
                  claim: {
                    tl,
                    track: isExamCert ? 'exam' : 'speak',
                    cefr: cefr.cefr,
                    levelKey: isExamCert ? `${tl}:exam:${examLabel}` : `${tl}:speak:band-${c.band}`,
                    levelTitleKo: isExamCert ? `${examLabel} · ${cefr.ko}` : `${cefr.ko} (${cefr.cefr})`,
                    levelTitleEn: isExamCert ? `${examLabel} · ${cefr.en}` : cefr.en,
                    summaryKo: cefr.summary.ko,
                    summaryEn: cefr.summary.en,
                    score,
                  },
                });
              }}
            />
          ) : null}
          {ok ? <CTA label={ko(nl) ? '코스 지도로' : 'Back to the map'} arrow={false} onPress={() => nav.reset({ name: 'daily' })} /> : (
            <>
              {missedIds.length ? <CTA label={ko(nl) ? '틀린 단어 복습하기' : 'Review missed words'} arrow={false} onPress={() => nav.push({ name: 'dailyReview' })} /> : null}
              <CTA label={ko(nl) ? '다시 시험 보기' : 'Take the test again'} arrow={false} onPress={retry} />
            </>
          )}
        </View>
      </View>
    );
  }
  return (
    <Screen>
      <View style={{ paddingHorizontal: 22, paddingTop: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={(i + (picked !== null ? 1 : 0)) / items.length} style={{ flex: 1, marginLeft: 12 }} />
          <Text style={{ marginLeft: 10, color: wrong > c.maxWrong ? C.coralText : C.sub, fontWeight: '700', fontSize: 13 }}>✕ {wrong}/{c.maxWrong}</Text>
        </View>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 10 }}>{testTitle(c, tl, nl, goal)} · {i + 1}/{items.length}</Text>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 22 }}>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{it.ask ? it.ask[nl] : it.listen ? (ko(nl) ? '듣고 뜻을 고르세요' : 'Listen and choose the meaning') : ko(nl) ? '뜻을 고르세요' : 'Choose the meaning'}</Text>
        <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
          {it.listen ? <BigRound icon="volume-high" onPress={() => say(it.t, L.tts)} size={60} /> : null}
          {it.listen && picked === null && it.r ? <Text style={{ marginTop: 10, fontSize: 16, color: C.sub, letterSpacing: 0.5 }}>{it.r}</Text> : null}
          {!it.listen || picked !== null ? <View style={{ marginTop: it.listen ? 8 : 0 }}><Han text={it.t} py={it.hide && picked === null ? undefined : it.r} size={it.t.length > 6 ? 22 : 30} /></View> : null}
          {it.m && picked !== null ? <Text style={{ marginTop: 8, fontSize: 14, color: C.sub, textAlign: 'center' }}>{it.m[nl]}</Text> : null}
        </Card>
        {opts.map((o, k) => (
          <Option key={`${attempt}-${i}-${k}`} n={k + 1} title={o.g[nl]} sub={o.sub} onPress={picked !== null ? undefined : () => {
            setPicked(k); playSfx(o.ok ? 'correct' : 'wrong', s.sound);
            if (!o.ok) { setWrong(wrong + 1); if (it.wid) setMissedIds([...missedIds, it.wid]); }
          }}
            state={picked === null ? 'idle' : o.ok ? 'correct' : k === picked ? 'wrong' : 'dim'} />
        ))}
      </ScrollView>
      {picked !== null ? (
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 6 }}>
          <CTA label="Continue" arrow={false} onPress={() => { setPicked(null); setI(i + 1); }} />
        </View>
      ) : null}
    </Screen>
  );
}

export { Han };
