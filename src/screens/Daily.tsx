// Course screens: the 104-week map, one study day (all quiz types from the curriculum JSON),
// and the skip test that opens later units. No speech recognition anywhere: listening,
// reading, tapping and self-rated shadowing (max 10 sentences a day).
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { G, LANGS, NL } from '../content';
import { BAND_WEEKS, MissionChoice, MissionLine, PDay, PMission, Pack, Quiz, TOTAL_WEEKS, Tok, bandOfWeek, chapterOf, courseState, daysOfWeek, dayTitle, itemsForWeeks, packOf, weekTheme } from '../daily';
import { useNav } from '../nav';
import { bandLabel } from '../placement';
import { nextStreak, todayStr, useCourseProgress, useStore } from '../store';
import { playSfx } from '../sfx';
import { C, shadow } from '../theme';
import { BigRound, Block, CTA, Card, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, say } from '../ui';
import { shuffle } from './Onboarding';
import { SYL_AUDIO } from '../packs/sylAudio';
import { createAudioPlayer } from 'expo-audio';

/** A bare syllable: the recorded file when we have it, otherwise the device voice reading a character. */
export function playSyl(p: Pack, pinyin: string, rate?: number) {
  const file = SYL_AUDIO[pinyin];
  if (file && !rate) { try { const pl = createAudioPlayer(file); pl.play(); return; } catch { /* fall back */ } }
  if (p.syl[pinyin]) say(p.syl[pinyin], TTS, rate);
}

const TTS = 'zh-CN';
const ko = (nl: NL) => nl === 'ko';
const stripTone = (p: string) => p.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');

/* ---------- text with romanization underneath (always for zh / ja) ---------- */
function Han({ text, py, size = 24, tokens, center = true, color = C.text }: { text?: string; py?: string; size?: number; tokens?: Tok[]; center?: boolean; color?: string }) {
  if (tokens) {
    return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start', alignItems: 'flex-start' }}>
        {tokens.map((t, i) => (
          <View key={i} style={{ alignItems: 'center', marginHorizontal: 2, marginBottom: 4 }}>
            <Text style={{ fontSize: size, fontWeight: '700', color }}>{t.t}</Text>
            <Text style={{ fontSize: Math.max(11, size * 0.48), color: C.sub, minHeight: size * 0.6 }}>{t.p}</Text>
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

function Feedback({ ok, nl, answer }: { ok: boolean; nl: NL; answer?: string }) {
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
  return (
    <>
      <View style={{ minHeight: 64, borderBottomWidth: 1.5, borderColor: C.line, flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 6, marginBottom: 14 }}>
        {chosen.map((i) => <Tap key={i} onPress={locked ? undefined : () => setChosen(chosen.filter((x) => x !== i))} style={{ marginRight: 8, marginBottom: 8 }}><View style={{ backgroundColor: '#FCDCD5', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center' }}>{show(blocks[i])}</View></Tap>)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {order.map((i) => (
          <Tap key={i} onPress={locked || chosen.includes(i) ? undefined : () => setChosen([...chosen, i])} style={{ marginRight: 8, marginBottom: 8 }}>
            <View style={{ backgroundColor: chosen.includes(i) ? '#F4EEEC' : '#fff', borderWidth: 1.5, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center', opacity: chosen.includes(i) ? 0.25 : 1 }}>{show(blocks[i])}</View>
          </Tap>
        ))}
      </View>
      {!locked ? <CTA label={ko(nl) ? '확인' : 'Check'} arrow={false} disabled={chosen.length !== answer.length} onPress={() => onDone(chosen.map((i) => blocks[i].t).join('|') === answer.join('|'))} style={{ marginTop: 14 }} /> : null}
    </>
  );
}

function MatchPairs({ q, nl, locked, onAnswer }: QProps) {
  const pairs = q.pairs as { word: string; hanzi: string; pinyin: string; meaning: G }[];
  const [right] = useState(() => shuffle(pairs.map((_, i) => i)));
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [miss, setMiss] = useState(0);
  const [bad, setBad] = useState<number | null>(null);
  const pickRight = (i: number) => {
    if (sel === null || locked) return;
    if (i === sel) {
      const m = [...matched, i];
      setMatched(m); setSel(null);
      if (m.length === pairs.length) onAnswer(miss <= 1, '');
    } else { setMiss(miss + 1); setBad(i); setTimeout(() => setBad(null), 500); }
  };
  // Every card gets the same fixed size so both columns line up evenly.
  const cell = (on: boolean, done: boolean, wrong: boolean): object => ({ backgroundColor: done ? C.greenBg : wrong ? '#FFF1EF' : on ? '#FCDCD5' : '#fff', borderWidth: 1.5, borderColor: done ? C.greenLine : on ? '#F6AFA3' : C.line, borderRadius: 14, paddingHorizontal: 8, marginBottom: 10, height: 84, alignItems: 'center', justifyContent: 'center', opacity: done ? 0.6 : 1 });
  return (
    <>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 12, textAlign: 'center' }}>{ko(nl) ? '짝을 맞춰 보세요' : 'Match the pairs'}</Text>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 1, marginRight: 6 }}>
          {pairs.map((x, i) => (
            <Tap key={i} onPress={matched.includes(i) ? undefined : () => { setSel(i); say(x.hanzi, TTS); }}>
              <View style={cell(sel === i, matched.includes(i), false)}><Han text={x.hanzi} py={x.pinyin} size={20} /></View>
            </Tap>
          ))}
        </View>
        <View style={{ flex: 1, marginLeft: 6 }}>
          {right.map((i) => (
            <Tap key={i} onPress={matched.includes(i) ? undefined : () => pickRight(i)}>
              <View style={cell(false, matched.includes(i), bad === i)}><Text style={{ textAlign: 'center', fontSize: 16, lineHeight: 21, color: C.text, fontWeight: '600' }}>{pairs[i].meaning[nl]}</Text></View>
            </Tap>
          ))}
        </View>
      </View>
    </>
  );
}

function QuizView(props: QProps) {
  const { q, p, nl, locked, onAnswer } = props;
  const [picked, setPicked] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const sylKey = q.audio_pinyin as string | undefined;
  const audio = (q.audio as string | undefined) ?? (sylKey ? p.syl[sylKey] : undefined);
  const play = (rate?: number) => { if (sylKey) playSyl(p, sylKey, rate); else if (audio) say(audio, TTS, rate); };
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
          <Choices opts={opts.map((o) => ({ title: o.hanzi!, sub: o.pinyin }))} answer={ans} locked={locked} picked={picked} onPick={(i) => { say(opts[i].hanzi!, TTS); pick(i, ans, `${opts[ans].hanzi} ${opts[ans].pinyin}`); }} />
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
    case 'pinyin_dictation': {
      const blocks = (q.blocks as string[]).map((b) => ({ t: b, p: '' }));
      const rev = q.reveal as { hanzi: string; pinyin: string };
      return (
        <>
          {listenBox(ko(nl) ? '듣고 병음을 골라 보세요' : 'Listen and build the pinyin')}
          <Builder blocks={blocks} answer={q.answer as string[]} locked={locked} nl={nl} show={(t) => <Text style={{ fontSize: 18, fontWeight: '600', color: C.text }}>{t.t}</Text>} onDone={(ok) => onAnswer(ok, `${rev.hanzi} ${rev.pinyin}`)} />
          {locked ? <View style={{ marginTop: 10 }}><Han text={rev.hanzi} py={rev.pinyin} size={26} /></View> : null}
        </>
      );
    }
    case 'order_sentence': {
      const s = p.sentences[q.sentence as string];
      return (
        <>
          <Prompt label={ko(nl) ? '순서대로 문장을 만드세요' : 'Put the words in order'}><Text style={{ fontSize: 19, fontWeight: '700', color: C.text, textAlign: 'center' }}>{(q.prompt as { meaning: G }).meaning[nl]}</Text></Prompt>
          <Builder blocks={q.blocks as Tok[]} answer={q.answer as string[]} locked={locked} nl={nl} show={(t) => <><Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{t.t}</Text><Text style={{ fontSize: 11, color: C.sub }}>{t.p}</Text></>} onDone={(ok) => { say(s.hanzi, TTS); onAnswer(ok, `${s.hanzi} ${s.pinyin}`); }} />
        </>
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
          <Choices opts={opts.map((o) => ({ title: o.hanzi!, sub: o.pinyin }))} answer={ans} locked={locked} picked={picked} onPick={(i) => { say(s.hanzi, TTS); pick(i, ans, `${opts[ans].hanzi} ${opts[ans].pinyin}`); }} />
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
            {showText || locked ? <View style={{ marginTop: 8 }}><Han tokens={s.tokens} size={20} /></View> : <Pressable onPress={() => setShowText(true)} style={{ marginTop: 8 }}><Text style={{ color: C.coralText, fontWeight: '600' }}>{ko(nl) ? '글자 보기' : 'Show text'}</Text></Pressable>}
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
  useEffect(() => { say(w.hanzi, TTS); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Card style={{ padding: 24, alignItems: 'center' }}>
      <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '새 단어' : 'NEW WORD'}</Text>
      {w.image ? <Text style={{ fontSize: 54, marginTop: 10 }}>{w.image}</Text> : null}
      <View style={{ marginTop: 10 }}><Han text={w.hanzi} py={w.pinyin} size={44} /></View>
      <Text style={{ fontSize: 20, fontWeight: '600', color: C.text, marginTop: 12 }}>{w.meaning[nl]}</Text>
      <View style={{ flexDirection: 'row', marginTop: 14 }}>
        <SpeakerBtn onPress={() => say(w.hanzi, TTS)} size={36} />
        <Pressable onPress={() => say(w.hanzi, TTS, 0.55)} style={{ marginLeft: 14, justifyContent: 'center' }}><Text style={{ color: C.sub }}>🐢 {ko(nl) ? '천천히' : 'Slower'}</Text></Pressable>
      </View>
    </Card>
  );
}

function GrammarCard({ p, id, nl }: { p: Pack; id: string; nl: NL }) {
  const g = p.grammar[id];
  return (
    <Card style={{ padding: 20 }}>
      <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '오늘의 문법' : 'GRAMMAR'}</Text>
      <Text style={{ fontSize: 17, color: C.text, marginTop: 8, lineHeight: 25, fontWeight: '600' }}>{g.text[nl]}</Text>
      {g.examples.map((e) => p.sentences[e] && (
        <Tap key={e} onPress={() => say(p.sentences[e].hanzi, TTS)} style={{ marginTop: 14 }}>
          <View style={{ backgroundColor: C.ivory, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.lineSoft }}>
            <Han tokens={p.sentences[e].tokens} size={20} center={false} />
            <Text style={{ color: C.sub, marginTop: 2 }}>🔊 {p.sentences[e].meaning[nl]}</Text>
          </View>
        </Tap>
      ))}
    </Card>
  );
}

function Mission({ m, nl, onDone }: { m: PMission; nl: NL; onDone: (mistakes: number) => void }) {
  const [at, setAt] = useState(0);
  const [log, setLog] = useState<{ me: boolean; line: Omit<MissionLine, 'speaker'> & { speaker?: string } }[]>([]);
  const [miss, setMiss] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const step = m.steps[at];
  useEffect(() => {
    if (!step) return;
    if (!('choose' in step)) {
      const t1 = setTimeout(() => { setLog((l) => [...l, { me: false, line: step }]); say(step.hanzi, TTS); }, 150);
      const t2 = setTimeout(() => setAt((a) => a + 1), 1050);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [at]); // eslint-disable-line react-hooks/exhaustive-deps
  const choice = step && 'choose' in step ? shuffleOnce(step as MissionChoice, at) : null;
  return (
    <View>
      <Card style={{ padding: 14, marginBottom: 12 }}>
        <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '대화 미션' : 'CHAT MISSION'}</Text>
        <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 4 }}>{m.title[nl]}</Text>
      </Card>
      {log.map((x, i) => (
        <View key={i} style={{ alignSelf: x.me ? 'flex-end' : 'flex-start', maxWidth: '86%', marginBottom: 10 }}>
          {!x.me && x.line.speaker ? <Text style={{ fontSize: 12, color: C.sub, marginBottom: 2 }}>{x.line.speaker}</Text> : null}
          <Tap onPress={() => say(x.line.hanzi, TTS)}>
            <View style={{ backgroundColor: x.me ? '#FCDCD5' : '#fff', borderRadius: 16, padding: 12, ...shadow }}>
              <Han tokens={x.line.tokens} size={19} center={false} />
              <Text style={{ fontSize: 13, color: C.sub, marginTop: 2 }}>{x.line.meaning[nl]}</Text>
            </View>
          </Tap>
        </View>
      ))}
      {choice ? (
        <View style={{ marginTop: 6 }}>
          <Text style={{ fontSize: 14, color: C.text, marginBottom: 8, fontWeight: '600' }}>{ko(nl) ? '뭐라고 답할까요?' : 'What do you say?'}</Text>
          {choice.map((c, i) => (
            <Tap key={`${at}-${i}`} onPress={() => {
              if (c.correct) { setLog((l) => [...l, { me: true, line: c }]); say(c.hanzi, TTS); setWrong(null); setAt(at + 1); }
              else { setMiss(miss + 1); setWrong(i); }
            }} style={{ marginBottom: 8 }}>
              <View style={{ backgroundColor: wrong === i ? '#FFF1EF' : '#fff', borderWidth: 1.5, borderColor: wrong === i ? '#F3A9A0' : C.line, borderRadius: 14, padding: 12 }}>
                <Han tokens={c.tokens} size={18} center={false} />
                {wrong === i ? <Text style={{ color: C.coralText, fontSize: 13 }}>{c.meaning[nl]} · {ko(nl) ? '다시 골라 보세요' : 'Try another'}</Text> : null}
              </View>
            </Tap>
          ))}
        </View>
      ) : null}
      {!step ? <CTA label={ko(nl) ? '미션 완료' : 'Mission done'} arrow={false} onPress={() => onDone(miss)} style={{ marginTop: 10 }} /> : null}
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
  const s = p.sentences[queue[at]];
  useEffect(() => { if (s) say(s.hanzi, TTS); }, [at]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!s) return null;
  const rate = (again: boolean) => {
    let q = queue;
    if (again && redoUsed < redo && q.length < 10) { q = [...q, queue[at]]; setQueue(q); setRedoUsed(redoUsed + 1); }
    setReps(0);
    if (at + 1 < q.length) setAt(at + 1); else onDone();
  };
  return (
    <Card style={{ padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 13, color: C.coralText, fontWeight: '700' }}>{ko(nl) ? '따라 말하기' : 'SHADOWING'}</Text>
        <Text style={{ fontSize: 13, color: C.sub }}>{at + 1}/{queue.length} · {ko(nl) ? '하루 최대 10문장' : 'max 10 a day'}</Text>
      </View>
      <View style={{ marginTop: 14 }}><Han tokens={s.tokens} size={26} /></View>
      <Text style={{ textAlign: 'center', color: C.sub, marginTop: 4 }}>{s.meaning[nl]}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 16 }}>
        <Pressable onPress={() => say(s.hanzi, TTS)} style={{ backgroundColor: C.coralSoft, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9, marginRight: 8 }}><Text style={{ color: C.coralText, fontWeight: '700' }}>🔊 {ko(nl) ? '듣기' : 'Listen'}</Text></Pressable>
        <Pressable onPress={() => say(s.hanzi, TTS, 0.55)} style={{ backgroundColor: C.coralSoft, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9 }}><Text style={{ color: C.coralText, fontWeight: '700' }}>🐢 {ko(nl) ? '천천히' : 'Slow'}</Text></Pressable>
      </View>
      <Pressable onPress={() => { setReps(Math.min(3, reps + 1)); say(s.hanzi, TTS); }} style={{ alignSelf: 'center', marginTop: 14, borderWidth: 1.5, borderColor: C.line, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 10 }}>
        <Text style={{ fontWeight: '700', color: C.text }}>🗣️ {ko(nl) ? `듣고 소리 내어 따라 하기 ${reps}/3` : `Listen & say it aloud ${reps}/3`}</Text>
      </Pressable>
      <Text style={{ textAlign: 'center', color: C.sub, fontSize: 12.5, marginTop: 14 }}>{ko(nl) ? '내 발음은 어땠나요?' : 'How did it sound?'}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, opacity: reps ? 1 : 0.4 }}>
        {[{ l: ko(nl) ? '😀 똑같다' : '😀 Same', a: false }, { l: ko(nl) ? '🙂 조금 달라요' : '🙂 A bit off', a: true }, { l: ko(nl) ? '🔁 다시 할래' : '🔁 Again', a: true }].map((x) => (
          <Pressable key={x.l} disabled={!reps} onPress={() => rate(x.a)} style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.line, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 8, marginHorizontal: 4 }}>
            <Text style={{ fontWeight: '600', color: C.text, fontSize: 13 }}>{x.l}</Text>
          </Pressable>
        ))}
      </View>
    </Card>
  );
}

export function DailyDayScreen({ id }: { id: string }) {
  const { s, set } = useStore();
  const { cp, setCp, tl } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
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
    const after = courseState(p, cp.dayDone, cp.startWeek, cp.skipTo);
    const nextDay = cand && after.isOpen(cand) ? cand : null;
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <ScrollView>
          <LinearGradient colors={['#FDB07E', '#F7836F']} style={{ paddingTop: ins.top, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, paddingBottom: 54 }}>
            <WeekPulse on><Mascot k={L.img.done} width="100%" /></WeekPulse>
            <Burst />
            <Text style={{ color: '#fff', fontSize: 29, fontWeight: '800', textAlign: 'center', marginTop: -26 }}>{ko(nl) ? '완료!' : 'Done!'} {L.done}</Text>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700', textAlign: 'center', marginTop: 4, paddingHorizontal: 24 }}>{chapterOf(p, d.id)}  {dayTitle(d, nl)}</Text>
          </LinearGradient>
          <View style={{ flexDirection: 'row', paddingHorizontal: 14, marginTop: -40 }}>
            <Card style={{ flex: 1, marginHorizontal: 4, padding: 12, alignItems: 'center' }}>
              <CountUp to={tally.xp + reward.bonus} prefix="+" style={{ fontSize: 24, fontWeight: '800', color: C.text }} />
              <Text style={{ fontSize: 12, color: C.sub }}>XP</Text>
            </Card>
            {[{ v: `${acc}%`, l: ko(nl) ? '정확도' : 'Accuracy' }, { v: `${d.newWords.length}`, l: ko(nl) ? '새 단어' : 'New words' }].map((x) => (
              <Card key={x.l} style={{ flex: 1, marginHorizontal: 4, padding: 12, alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: '800', color: C.text }}>{x.v}</Text>
                <Text style={{ fontSize: 12, color: C.sub }}>{x.l}</Text>
              </Card>
            ))}
          </View>
          <View style={{ alignItems: 'center', marginTop: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 14, paddingVertical: 7 }}>
              <Ionicons name="flame" size={18} color={C.orange} />
              <Text style={{ marginLeft: 6, fontWeight: '800', color: '#9A5A2B' }}>{ko(nl) ? `${s.streak}일 연속 학습 중` : `${s.streak}-day streak`}</Text>
            </View>
          </View>
          {reward.perfect || reward.weekDone ? (
            <View style={{ marginHorizontal: 18, marginTop: 14, gap: 8 }}>
              {reward.perfect ? <Card style={{ padding: 14, flexDirection: 'row', alignItems: 'center' }}><Ionicons name="star" size={22} color={C.orange} /><Text style={{ marginLeft: 10, color: C.text, fontWeight: '700', flex: 1 }}>{ko(nl) ? '퍼펙트! 전부 맞혔어요 · +20 XP' : 'Perfect! Every answer right · +20 XP'}</Text></Card> : null}
              {reward.weekDone ? <Card style={{ padding: 14, flexDirection: 'row', alignItems: 'center' }}><Ionicons name="trophy" size={22} color={C.coral} /><Text style={{ marginLeft: 10, color: C.text, fontWeight: '700', flex: 1 }}>{ko(nl) ? `${d.week}주차 완주! · +50 XP` : `Week ${d.week} complete! · +50 XP`}</Text></Card> : null}
            </View>
          ) : null}
          {missed.length ? <Text style={{ textAlign: 'center', color: C.sub, marginTop: 16, paddingHorizontal: 24 }}>{ko(nl) ? `틀린 단어 ${missed.length}개는 다음 날 복습에 나와요.` : `${missed.length} missed words come back in tomorrow's review.`}</Text> : null}
        </ScrollView>
        <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 8, gap: 10 }}>
          {nextDay ? <CTA label={ko(nl) ? `다음 날 (${nextDay.week}주 ${nextDay.day}일) 바로 하기` : `Next day: Week ${nextDay.week} · Day ${nextDay.day}`} arrow={false} onPress={() => nav.reset({ name: 'day', id: nextDay.id })} /> : null}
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
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13.5 }}>{chapterOf(p, d.id)}  {dayTitle(d, nl)} · {BLOCK_NAME[cur.block]?.[nl] ?? cur.block}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={(i + (needsNext ? 1 : 0)) / steps.length} style={{ flex: 1, marginLeft: 12 }} />
          {combo >= 3 ? <Text style={{ marginLeft: 10, fontWeight: '800', color: C.orange }}>🔥 {combo}</Text> : null}
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} key={i}>
        {cur.s.k === 'word' ? <WordCard p={p} id={cur.s.id} nl={nl} /> : null}
        {cur.s.k === 'grammar' ? <GrammarCard p={p} id={cur.s.id} nl={nl} /> : null}
        {cur.s.k === 'quiz' ? <QuizView q={cur.s.q} p={p} nl={nl} locked={!!result} onAnswer={onAnswer(cur.s.q)} /> : null}
        {cur.s.k === 'mission' ? <Mission m={p.missions[cur.s.id]} nl={nl} onDone={(mistakes) => { setTally((t) => ({ xp: t.xp + 20, right: t.right + (mistakes ? 0 : 1), total: t.total + 1 })); next(); }} /> : null}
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

/* ---------- the 104-week map ---------- */
/* ---------- winding week map: each week is a node on a zigzag road ---------- */
const WM_ROW = 112; // vertical distance between nodes
const WM_NODE = 64;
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
function WeekPulse({ on, children }: { on: boolean; children: React.ReactNode }) {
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

export function WeekMap({ p, st, nl, onOpen }: { p: Pack; st: ReturnType<typeof courseState>; nl: NL; onOpen: (week: number) => void }) {
  const [w, setW] = useState(0);
  const have = p.weeks;
  const last = Math.min(TOTAL_WEEKS, Math.max(...have, st.openThrough) + WM_SOON);
  const weeks = Array.from({ length: last }, (_, i) => i + 1);
  const H = WM_ROW * weeks.length + 40;
  const pos = (i: number) => ({ x: w * (i % 2 ? 0.72 : 0.28), y: 36 + i * WM_ROW });
  const weekDone = (wk: number) => daysOfWeek(p, wk).length > 0 && daysOfWeek(p, wk).every((x) => st.doneSet.has(x.id));
  const hasContent = (wk: number) => have.includes(wk);
  const isOpen = (wk: number) => wk < st.openThrough || daysOfWeek(p, wk).some((x) => st.isOpen(x));
  const currentWeek = st.next?.week ?? null;
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginTop: 18, height: H }}>
      {w ? (
        <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
          {weeks.slice(0, -1).map((wk, i) => {
            const a = pos(i), b = pos(i + 1), mx = (a.x + b.x) / 2;
            const passed = weekDone(wk);
            return <Path key={wk} d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} stroke={passed ? '#F3A497' : '#EDCDBB'} strokeWidth={6} strokeDasharray={hasContent(wk + 1) ? undefined : '2 10'} strokeLinecap="round" fill="none" />;
          })}
        </Svg>
      ) : null}
      {w ? weeks.map((wk, i) => {
        const pt = pos(i);
        const done = weekDone(wk), current = wk === currentWeek, open = isOpen(wk), content = hasContent(wk);
        // Same look as the lesson path: coral for finished, a breathing node for "you are here", grey for locked.
        const bg = done || current ? C.coral : open && content ? '#FFF6F3' : '#F1EBE9';
        const border = done || current ? '#fff' : open && content ? C.coral : '#E6DDDA';
        const size = current ? WM_NODE + 14 : WM_NODE;
        return (
          <Pressable key={wk} disabled={!open || !content} onPress={() => onOpen(wk)} style={{ position: 'absolute', top: pt.y - size / 2, left: pt.x - 60, width: 120, alignItems: 'center' }}>
            <WeekPulse on={current}>
              <View style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: bg, borderWidth: 3, borderColor: border, opacity: !open || !content ? 0.6 : 1, ...shadow }}>
                {done ? <Ionicons name="checkmark" size={28} color="#fff" /> : !open || !content ? <Ionicons name={content ? 'lock-closed' : 'time-outline'} size={18} color={C.muted} /> : <Text style={{ fontWeight: '800', fontSize: current ? 22 : 18, color: current ? '#fff' : C.coralText }}>{wk}</Text>}
              </View>
            </WeekPulse>
            <Text style={{ marginTop: 6, fontSize: 12, fontWeight: current ? '800' : '500', color: current ? C.coralText : C.sub }}>{current ? (ko(nl) ? '지금 여기' : 'You are here') : ko(nl) ? `${wk}주` : `Wk ${wk}`}</Text>
          </Pressable>
        );
      }) : null}
    </View>
  );
}

export function DailyCourseScreen() {
  const { s } = useStore();
  const { cp, tl } = useCourseProgress();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl);
  const st = p ? courseState(p, cp.dayDone, cp.startWeek, cp.skipTo) : null;
  const doneCount = cp.dayDone.length;
  // Tapping a week node opens its first day that is still open (or the first open day to review).
  const openWeek = (wk: number) => {
    if (!p || !st) return;
    const pick = firstOpenDay(p, st, wk);
    if (pick) nav.push({ name: 'day', id: pick.id });
  };
  const bands = [0, 1, 2, 3, 4, 5].map((b) => ({ b, lo: BAND_WEEKS[b], hi: (BAND_WEEKS[b + 1] ?? TOTAL_WEEKS + 1) - 1 }));
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 6 }}>
        <RoundIcon name="chevron-back" size={36} onPress={nav.back} />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={{ fontSize: 13, color: C.sub }}>{L.sub} · {s.goal === 'exam' ? (ko(nl) ? '시험 준비' : 'Exam prep') : ko(nl) ? '일상 회화' : 'Conversation'}</Text>
          <Text style={{ fontSize: 21, fontWeight: '800', color: C.text }}>{ko(nl) ? '2년 코스 · 104주' : '2-year course · 104 weeks'}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 50 }}>
        <Card style={{ padding: 16, flexDirection: 'row', alignItems: 'center' }}>
          <Mascot k={L.img.peek} width={78} bob={false} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: C.text }}>{cp.placementLabel ? `${ko(nl) ? '내 레벨' : 'My level'}: ${cp.placementLabel}` : ko(nl) ? '처음부터 시작' : 'Starting from scratch'}</Text>
            <Text style={{ fontSize: 13, color: C.sub, marginTop: 3 }}>{ko(nl) ? `완료한 날 ${doneCount}일 · 전체 ${TOTAL_WEEKS * 7}일` : `${doneCount} days done of ${TOTAL_WEEKS * 7}`}</Text>
            <Progress value={doneCount / (TOTAL_WEEKS * 7)} style={{ marginTop: 8 }} />
          </View>
        </Card>
        {p && st ? <WeekMap p={p} st={st} nl={nl} onOpen={openWeek} /> : null}
        {!p ? (
          <Card style={{ padding: 16, marginTop: 14 }}>
            <Text style={{ color: C.text, fontSize: 15, fontWeight: '600' }}>{ko(nl) ? `${L.sub.split(' · ')[0]} 코스 콘텐츠는 준비 중이에요.` : 'Course content for this language is coming soon.'}</Text>
            <Text style={{ color: C.sub, marginTop: 4 }}>{ko(nl) ? '지금은 1단원(카페)으로 연습할 수 있어요.' : 'You can practise unit 1 (café) for now.'}</Text>
            <CTA label={ko(nl) ? '1단원 하러 가기' : 'Go to unit 1'} onPress={() => nav.push({ name: 'path' })} style={{ marginTop: 12 }} />
          </Card>
        ) : bands.map(({ b, lo, hi }) => {
          const ready = p.weeks.filter((w) => w >= lo && w <= hi);
          const firstMissing = ready.length ? Math.max(...ready) + 1 : lo;
          return (
            <View key={b} style={{ marginTop: 22 }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: C.coralText, letterSpacing: 0.5 }}>{b === 0 ? (ko(nl) ? '입문' : 'BASICS') : `${bandLabel(tl, b, nl)} →`} · {ko(nl) ? `${lo}–${hi}주` : `weeks ${lo}–${hi}`}</Text>
              {ready.map((w) => {
                const days = daysOfWeek(p, w);
                const allDone = days.every((x) => st!.doneSet.has(x.id));
                const canSkip = w > st!.openThrough && !allDone;
                return (
                  <Card key={w} style={{ padding: 14, marginTop: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 12.5, color: C.sub }}>{ko(nl) ? `${w}주차` : `Week ${w}`}{w < st!.openThrough && !allDone ? (ko(nl) ? ' · 건너뜀 (자유 복습)' : ' · skipped (open)') : ''}</Text>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 2 }}>{weekTheme(p, w)?.[nl]}</Text>
                      </View>
                      {allDone ? <Ionicons name="checkmark-circle" size={24} color={C.green} /> : null}
                      {canSkip ? (
                        <Pressable onPress={() => nav.push({ name: 'dailySkip', week: w })} style={{ backgroundColor: C.coralSoft, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 }}>
                          <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 12.5 }}>⚡ {ko(nl) ? '여기로 건너뛰기' : 'Jump here'}</Text>
                        </Pressable>
                      ) : null}
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                      {days.map((x) => {
                        const done = st!.doneSet.has(x.id), open = st!.isOpen(x), isNext = st!.next?.id === x.id;
                        return (
                          <Pressable key={x.id} disabled={!open} onPress={() => nav.push({ name: 'day', id: x.id })} style={{ alignItems: 'center' }}>
                            <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.coral : isNext ? '#fff' : open ? '#FFF6F3' : '#F1EBE9', borderWidth: isNext ? 3 : 1.5, borderColor: done ? C.coral : open ? C.coral : '#E6DDDA' }}>
                              {done ? <Ionicons name="checkmark" size={20} color="#fff" /> : open ? <Text style={{ fontWeight: '800', color: C.coralText }}>{x.day === 7 ? '★' : x.day}</Text> : <Ionicons name="lock-closed" size={14} color={C.muted} />}
                            </View>
                            <Text style={{ fontSize: 10.5, color: isNext ? C.coralText : C.sub, marginTop: 3, fontWeight: isNext ? '700' : '400' }}>{isNext ? (ko(nl) ? '오늘' : 'Today') : x.day === 7 ? (ko(nl) ? '모의' : 'Mock') : `D${x.day}`}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </Card>
                );
              })}
              {firstMissing <= hi ? (
                <View style={{ marginTop: 10, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#E6D6D0', padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="lock-closed" size={16} color={C.muted} />
                  <Text style={{ color: C.sub, marginLeft: 8, flex: 1 }}>{ko(nl) ? `${firstMissing}–${hi}주차 · 콘텐츠 준비 중` : `Weeks ${firstMissing}–${hi} · coming soon`}</Text>
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

/* ---------- skip test: pass 8 of 10 to open everything up to `week` ---------- */
export function DailySkipScreen({ week }: { week: number }) {
  const { s } = useStore();
  const { cp, setCp, tl, track } = useCourseProgress();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en';
  const L = LANGS[tl];
  const p = packOf(tl)!;
  const from = courseState(p, cp.dayDone, cp.startWeek, cp.skipTo).openThrough;
  const items = useMemo(() => shuffle(itemsForWeeks(tl, Math.min(from, week - 1), week, track)).slice(0, 10), [week]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const it = items[i];
  const opts = useMemo(() => (it ? shuffle(it.opts.map((g, k) => ({ g, ok: k === 0 }))) : []), [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (it?.listen) say(it.t, TTS); }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const PASS = Math.ceil(items.length * 0.8);

  if (!it) {
    const ok = right >= PASS;
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <LinearGradient colors={ok ? ['#FDB07E', '#F7836F'] : ['#F3D9CF', '#EBC3B6']} style={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30, paddingBottom: 50 }}>
          <Mascot k={ok ? L.img.done : L.img.peek} width="100%" />
          <Text style={{ color: ok ? '#fff' : C.text, fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: -24 }}>{ok ? (ko(nl) ? '건너뛰기 성공!' : 'Jump unlocked!') : ko(nl) ? '조금만 더 연습해요' : 'Almost there'}</Text>
          <Text style={{ color: ok ? '#fff' : C.sub, fontSize: 15, textAlign: 'center', marginTop: 4 }}>{items.length}{ko(nl) ? `문제 중 ${right}개 정답 (통과 ${PASS}개)` : ` questions · ${right} right (pass: ${PASS})`}</Text>
        </LinearGradient>
        <Card style={{ margin: 22, marginTop: -30, padding: 18 }}>
          <Text style={{ fontSize: 15, color: C.text, textAlign: 'center', lineHeight: 22 }}>
            {ok ? (ko(nl) ? `${week}주차까지 열렸어요. 건너뛴 단원도 언제든 다시 볼 수 있어요.` : `Everything up to week ${week} is open. Skipped units stay open for review.`) : ko(nl) ? '지금 단원부터 차근차근 하면 금방 갈 수 있어요. 언제든 다시 도전할 수 있어요.' : 'Keep going from your current unit. You can try again any time.'}
          </Text>
        </Card>
        <View style={{ flex: 1 }} />
        <View style={{ padding: 18 }}><CTA label="Continue" arrow={false} onPress={() => { if (ok) setCp({ skipTo: week }); nav.reset({ name: 'daily' }); }} /></View>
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
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 10 }}>⚡ {ko(nl) ? `${week}주차로 건너뛰기 시험 · ${PASS}/${items.length} 이상 통과` : `Jump to week ${week} · pass ${PASS}/${items.length}`}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 22 }}>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{it.listen ? (ko(nl) ? '듣고 뜻을 고르세요' : 'Listen and choose the meaning') : ko(nl) ? '뜻을 고르세요' : 'Choose the meaning'}</Text>
        <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
          {it.listen ? <BigRound icon="volume-high" onPress={() => say(it.t, TTS)} size={60} /> : null}
          {!it.listen || picked !== null ? <View style={{ marginTop: it.listen ? 8 : 0 }}><Han text={it.t} py={it.r} size={it.t.length > 6 ? 22 : 30} /></View> : null}
        </Card>
        {opts.map((o, k) => (
          <Option key={`${i}-${k}`} n={k + 1} title={o.g[nl]} onPress={picked !== null ? undefined : () => { setPicked(k); if (o.ok) setRight(right + 1); }}
            state={picked === null ? 'idle' : o.ok ? 'correct' : k === picked ? 'wrong' : 'dim'} />
        ))}
        {picked !== null ? <CTA label="Continue" arrow={false} onPress={() => { setPicked(null); setI(i + 1); }} style={{ marginTop: 8 }} /> : null}
      </ScrollView>
    </Screen>
  );
}

export { Han };
