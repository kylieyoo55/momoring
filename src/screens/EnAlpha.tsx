// Interactive English Phonics & Pronunciation screens (Level 0 of General English, TOEIC L&R & TOEIC S&W).
// Mirrors TrAlpha.tsx with English voice (en-US), match games, real-word rewards, Pre-A1 Certificate,
// admin-only node counts, and controlled single-open accordion support.
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { CEFR_LEVELS } from '../certificates';
import { useScreenSize } from '../components/DeviceFrame';
import { LANGS, NL } from '../content';
import { EN_ALPHA_CHAPTERS, EN_ALPHA_NODES, EN_ALPHA_TEST, EN_ALPHA_TEST_1, buildEnAlphaQuiz, emptyEnAlpha, enAlphaNodeById, nextEnAlphaNode } from '../enAlpha';
import type { AlphaCard, AlphaNode, AlphaProgress, AlphaQ, AlphaRule, AlphaWord } from '../idAlpha';
import { IMG } from '../images';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { playSfx } from '../sfx';
import { State, nextStreak, todayIdx, todayStr, useStore } from '../store';
import { C } from '../theme';
import { CTA, Card, FullMascot, Img, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, say, stopAllSpeech } from '../ui';
import { Feedback, PANDA_W, PandaHop, WM_NODE, WeekPulse, macImg } from './Daily';

const LANG = 'en-US';
const alphaOf = (s: State): AlphaProgress => s.enAlpha ?? emptyEnAlpha;

/** True when an English beginner (band 0 / unset) hasn't completed the Phonics & Pronunciation intro yet. */
export function enAlphaFirst(s: State) {
  if (s.tl !== 'en' || alphaOf(s).done.includes(EN_ALPHA_TEST)) return false;
  const key = s.goal === 'exam' ? (s.exam === 'TOEIC S&W' ? 'en.toeic_sw' : 'en.toeic_lr') : 'en.speak';
  const cp = s.course[key];
  return (cp?.placementBand ?? 0) === 0;
}

function useEnAlpha() {
  const { s } = useStore();
  const { isAdmin } = useAuth();
  const p = alphaOf(s);
  const next = nextEnAlphaNode(p);
  const isOpen = (n: AlphaNode) => isAdmin || p.done.includes(n.id) || n.id === next?.id;
  return { p, next, isOpen };
}

export function EnAlphaCard() {
  const { s } = useStore();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en', ko = nl === 'ko';
  const { p, next } = useEnAlpha();
  const ch = !p.done.includes(EN_ALPHA_TEST_1) ? EN_ALPHA_CHAPTERS[0] : EN_ALPHA_CHAPTERS[1];
  const doneN = EN_ALPHA_NODES.filter((n) => p.done.includes(n.id)).length;
  const skipTarget = ch.testId;
  const courseTitle = s.goal === 'exam'
    ? `${s.exam === 'TOEIC S&W' ? 'TOEIC S&W' : 'TOEIC L&R'} ${ko ? '준비 코스' : 'prep course'}`
    : ko ? '일상회화 코스' : 'Conversation course';
  return (
    <Card style={{ marginHorizontal: 16, marginTop: 14, padding: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }} numberOfLines={1}>{courseTitle}</Text>
          <Text style={{ fontSize: 14, color: C.sub, marginTop: 2 }} numberOfLines={1}>
            {next ? `${ch.title[nl]} · ${next.title[nl]}` : ko ? '파닉스·발음 기초 완료!' : 'Foundations complete!'}
          </Text>
        </View>
        <View style={{ backgroundColor: C.coralSoft, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
          <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 12 }}>Pre-A1</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 10 }}>
        <Progress value={doneN / EN_ALPHA_NODES.length} style={{ flex: 1 }} />
        <Text style={{ marginLeft: 8, color: C.sub, fontSize: 12.5 }}>{doneN}/{EN_ALPHA_NODES.length}</Text>
      </View>
      {next ? <CTA label={ko ? '오늘 공부 시작' : "Start today's study"} icon="play" onPress={() => nav.push({ name: 'enAlpha', id: next.id })} /> : null}
      {next && next.id !== skipTarget ? (
        <Pressable onPress={() => nav.push({ name: 'enAlpha', id: skipTarget })} style={{ alignItems: 'center', paddingTop: 10 }}>
          <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 13 }}>
            {skipTarget === EN_ALPHA_TEST_1
              ? (ko ? '파닉스 기초를 이미 알아요 · 1단원 시험 보고 건너뛰기' : 'Already know basic phonics? Skip Part 1')
              : (ko ? '이중자음·연음을 이미 알아요 · 최종 시험 보고 건너뛰기' : 'Already know linking? Skip with final test')}
          </Text>
        </Pressable>
      ) : null}
    </Card>
  );
}

const ROW = 128, TOP = 64;
function EnAlphaChapterRoad({
  chapter,
  open,
  onToggle,
  locked = false,
}: {
  chapter: (typeof EN_ALPHA_CHAPTERS)[number];
  open: boolean;
  onToggle: () => void;
  locked?: boolean;
}) {
  const { s } = useStore();
  const { isAdmin } = useAuth();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en', ko = nl === 'ko';
  const { p, next, isOpen } = useEnAlpha();
  const [w, setW] = useState(0);
  const nodes = chapter.nodes;
  const H = TOP + nodes.length * ROW + 10;
  const doneN = nodes.filter((n) => p.done.includes(n.id)).length;
  const hasNext = !!next && nodes.some((n) => n.id === next.id);
  const pos = (i: number) => ({ x: w * (i % 2 ? (w > 600 ? 0.66 : 0.7) : (w > 600 ? 0.34 : 0.3)), y: TOP + i * ROW + 38 });
  return (
    <View style={{ marginTop: 10 }}>
      <Pressable
        onPress={locked ? undefined : onToggle}
        style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: locked ? '#F8F2EE' : '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, opacity: locked ? 0.72 : 1 }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: locked ? C.sub : C.coralText }}>{chapter.title[nl]}</Text>
          <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>
            {locked
              ? (ko ? '1단원 정리 시험 통과 후 열려요' : 'Pass Part 1 test to unlock')
              : (ko ? `${doneN} / ${nodes.length} 완료` : `${doneN} / ${nodes.length} done`)}
          </Text>
        </View>
        {locked ? (
          <Ionicons name="lock-closed" size={16} color="#9C918D" />
        ) : (
          <>
            {hasNext ? <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText, marginRight: 8 }}>{ko ? '지금 여기' : 'You are here'}</Text> : null}
            {isAdmin && doneN === nodes.length ? <Ionicons name="checkmark-circle" size={18} color={C.green} style={{ marginRight: 6 }} /> : null}
            <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
          </>
        )}
      </Pressable>
      {open && !locked ? (
        <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginHorizontal: 12, height: H }}>
          {w ? (
            <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
              {nodes.slice(0, -1).map((n, i) => {
                const a = pos(i), b = pos(i + 1), mx = (a.x + b.x) / 2;
                return <Path key={n.id} d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} stroke={p.done.includes(n.id) ? '#F3A497' : '#EDCDBB'} strokeWidth={5} strokeLinecap="round" fill="none" />;
              })}
            </Svg>
          ) : null}
          {w ? nodes.map((n, i) => {
            const pt = pos(i), done = p.done.includes(n.id), canOpen = isOpen(n), isNext = next?.id === n.id;
            return (
              <Tap key={n.id} onPress={canOpen ? () => nav.push({ name: 'enAlpha', id: n.id }) : undefined} style={{ position: 'absolute', top: pt.y - 42, left: pt.x - 75, width: 150, alignItems: 'center' }}>
                <WeekPulse on={isNext}>
                  <View style={{ opacity: canOpen ? 1 : 0.55 }}>
                    <Img k={macImg('en', i)} width={WM_NODE} />
                    {done ? <Ionicons name="checkmark-circle" size={26} color={C.green} style={{ position: 'absolute', right: -4, bottom: 0, backgroundColor: '#fff', borderRadius: 13 }} /> : null}
                    {!canOpen ? <Ionicons name="lock-closed" size={18} color="#9C918D" style={{ position: 'absolute', right: 0, bottom: 2 }} /> : null}
                  </View>
                </WeekPulse>
                {isNext ? <View pointerEvents="none" style={{ position: 'absolute', top: -30, left: (150 - PANDA_W) / 2 }}><PandaHop /></View> : null}
                <Text numberOfLines={2} style={{ fontSize: 13, fontWeight: isNext ? '800' : '600', color: isNext ? C.coralText : canOpen ? C.text : C.sub, textAlign: 'center', marginTop: 2 }}>
                  {isNext ? `${ko ? '오늘' : 'Today'} · ${n.title[nl]}` : n.title[nl]}
                </Text>
              </Tap>
            );
          }) : null}
        </View>
      ) : null}
    </View>
  );
}

export function EnAlphaCurrentRoad() {
  const { p } = useEnAlpha();
  const [open, setOpen] = useState(true);
  const activeChapter = !p.done.includes(EN_ALPHA_TEST_1) ? EN_ALPHA_CHAPTERS[0] : EN_ALPHA_CHAPTERS[1];
  return <EnAlphaChapterRoad chapter={activeChapter} open={open} onToggle={() => setOpen(!open)} />;
}

/** Level 0 collapsible section placed at the top of General English, TOEIC L&R & TOEIC S&W maps. */
export function EnAlphaCourseSection({ defaultOpen = false, open, onToggle }: { defaultOpen?: boolean; open?: boolean; onToggle?: () => void }) {
  const { isAdmin } = useAuth();
  const { s } = useStore();
  const nl: NL = s.nl ?? 'en', ko = nl === 'ko';
  const { p, next } = useEnAlpha();
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : localOpen;
  const toggleSection = () => (onToggle ? onToggle() : setLocalOpen(!localOpen));
  const defaultCh = next && EN_ALPHA_CHAPTERS[1].nodes.some((n) => n.id === next.id) ? 'ch2' : 'ch1';
  const [openCh, setOpenCh] = useState<string | null>(defaultCh);
  const doneCount = EN_ALPHA_NODES.filter((n) => p.done.includes(n.id)).length;
  return (
    <View style={{ marginTop: 18 }}>
      <Pressable onPress={toggleSection} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1, borderColor: C.lineSoft }}>
        <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: '#F3E6DA', borderWidth: 1, borderColor: '#B57B4C', marginRight: 9 }}>
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#8A562E' }}>ABC</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>
            {ko ? `파닉스 · 발음 기초${isAdmin ? ` (${doneCount}/${EN_ALPHA_NODES.length})` : ''}` : `Phonics & Pronunciation${isAdmin ? ` (${doneCount}/${EN_ALPHA_NODES.length})` : ''}`}
          </Text>
          <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>
            {ko ? '1단원 모음·자음 · 2단원 이중자음·강세·연음' : 'Part 1 vowels & consonants · Part 2 digraphs & linking'}
          </Text>
        </View>
        <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
      </Pressable>
      {isOpen ? (
        <View>
          {EN_ALPHA_CHAPTERS.map((ch, idx) => {
            const locked = idx === 1 && !isAdmin && !p.done.includes(EN_ALPHA_TEST_1);
            return (
              <EnAlphaChapterRoad
                key={ch.id}
                chapter={ch}
                locked={locked}
                open={openCh === ch.id}
                onToggle={() => setOpenCh(openCh === ch.id ? null : ch.id)}
              />
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

function WordPill({ word, nl }: { word: AlphaWord; nl: NL }) {
  return (
    <Pressable onPress={() => say(word.t, LANG)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, marginTop: 10 }}>
      <Ionicons name="volume-medium" size={20} color={C.coral} style={{ marginRight: 10 }} />
      <Text style={{ fontSize: 20, fontWeight: '800', color: C.text }}>{word.t}</Text>
      <Text style={{ fontSize: 14.5, color: C.sub, marginLeft: 10, flexShrink: 1 }}>{word.r} · {word.m[nl]}</Text>
    </Pressable>
  );
}

function RulePage({ rule, nl }: { rule: AlphaRule; nl: NL }) {
  return (
    <Card style={{ flex: 1, minHeight: 420, padding: 26, justifyContent: 'space-between' }}>
      <View>
        <Text style={{ fontSize: 24, fontWeight: '800', color: C.text }}>{rule.title[nl]}</Text>
        <Text style={{ fontSize: 17, color: C.text, lineHeight: 28, marginTop: 14 }}>{rule.text[nl]}</Text>
      </View>
      <View style={{ marginTop: 20 }}>
        {rule.ex.map((x) => <WordPill key={x.t} word={x} nl={nl} />)}
      </View>
    </Card>
  );
}

function LetterPage({ card, nl }: { card: AlphaCard; nl: NL }) {
  const ko = nl === 'ko';
  useEffect(() => { say(card.speak, LANG); }, [card.speak]);
  return (
    <Card style={{ flex: 1, minHeight: 420, padding: 26, justifyContent: 'space-between' }}>
      <View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ minWidth: 112, paddingHorizontal: 18, paddingVertical: 20, borderRadius: 22, backgroundColor: '#FFF4EF', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: card.letter.length > 6 ? 24 : card.letter.length > 4 ? 30 : 48, fontWeight: '800', color: C.coralText, textAlign: 'center' }}>{card.letter}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: '800', color: C.text }}>{ko ? card.soundKo : card.soundEn}</Text>
            <Text style={{ fontSize: 14, color: C.sub, marginTop: 3 }}>{ko ? card.soundEn : card.soundKo}</Text>
          </View>
          <SpeakerBtn size={44} onPress={() => say(card.speak, LANG)} />
        </View>
        <View style={{ marginTop: 20, backgroundColor: '#FAF5F2', borderRadius: 16, padding: 16 }}>
          <Text style={{ fontSize: 16, color: C.text, lineHeight: 25 }}>💡 {card.tip[nl]}</Text>
        </View>
      </View>
      <View style={{ marginTop: 20 }}>
        <Text style={{ fontSize: 13.5, fontWeight: '700', color: C.sub }}>{ko ? '예시 단어를 눌러 소리를 들어보세요' : 'Tap the example word to hear it'}</Text>
        <WordPill word={card.ex} nl={nl} />
      </View>
    </Card>
  );
}

function AlphaMatch({ cards, locked, onAnswer, nl }: { cards: AlphaCard[]; locked: boolean; onAnswer: (ok: boolean) => void; nl: NL }) {
  const { s } = useStore();
  const ko = nl === 'ko';
  const [rightOrder] = useState(() => {
    const idx = cards.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  });
  const [selL, setSelL] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongR, setWrongR] = useState<number | null>(null);
  const [area, setArea] = useState(0);
  const pickLeft = (i: number) => {
    if (locked || matched.includes(i)) return;
    setSelL(i); setWrongR(null); say(cards[i].speak, LANG);
  };
  const pickRight = (origIdx: number) => {
    if (locked || selL === null || matched.includes(origIdx)) return;
    if (selL === origIdx) {
      playSfx('correct', s.sound);
      const next = [...matched, origIdx];
      setMatched(next); setSelL(null); setWrongR(null);
      if (next.length === cards.length) onAnswer(true);
    } else {
      playSfx('wrong', s.sound);
      setWrongR(origIdx);
    }
  };
  const n = cards.length;
  const MIN_CARD = 88;
  const gap = 10;
  const h = Math.max(MIN_CARD, Math.floor((area - gap * (n - 1)) / n));
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 14, textAlign: 'center', fontWeight: '600' }}>
        {ko ? '글자와 발음·규칙을 짝지어 보세요!' : 'Match each letter/rule with its sound!'}
      </Text>
      <View style={{ flex: 1, minHeight: n * (MIN_CARD + gap) }} onLayout={(e) => setArea(e.nativeEvent.layout.height)}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1, gap }}>
            {cards.map((c, i) => {
              const done = matched.includes(i), active = selL === i;
              return (
                <Tap key={c.letter} onPress={() => pickLeft(i)}>
                  <View style={{ height: h, borderRadius: 18, borderWidth: 2, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.greenBg : active ? C.coralSoft : '#fff', borderColor: done ? C.greenLine : active ? C.coral : C.line, opacity: done ? 0.55 : 1 }}>
                    <Text numberOfLines={2} style={{ fontSize: c.letter.length > 6 ? 17 : c.letter.length > 4 ? 21 : 28, fontWeight: '800', color: done ? C.green : C.text, textAlign: 'center' }}>{c.letter}</Text>
                  </View>
                </Tap>
              );
            })}
          </View>
          <View style={{ flex: 1, gap }}>
            {rightOrder.map((origIdx) => {
              const c = cards[origIdx], done = matched.includes(origIdx), bad = wrongR === origIdx;
              return (
                <Tap key={c.letter} onPress={() => pickRight(origIdx)}>
                  <View style={{ height: h, borderRadius: 18, borderWidth: 2, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.greenBg : bad ? '#FFF1EF' : '#fff', borderColor: done ? C.greenLine : bad ? '#F3A9A0' : C.line, opacity: done ? 0.55 : 1 }}>
                    <Text numberOfLines={2} style={{ fontSize: 17, lineHeight: 23, fontWeight: '700', color: done ? C.green : C.text, textAlign: 'center' }}>{ko ? c.soundKo : c.soundEn}</Text>
                  </View>
                </Tap>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

function AlphaQuestion({ q, locked, onAnswer, nl }: { q: AlphaQ; locked: boolean; onAnswer: (ok: boolean) => void; nl: NL }) {
  const ko = nl === 'ko';
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    if (q.kind === 'listen') say(q.card.speak, LANG);
    else if (q.kind === 'word') say(q.word.t, LANG);
  }, [q]);
  if (q.kind === 'match') return <AlphaMatch cards={q.cards} locked={locked} onAnswer={onAnswer} nl={nl} />;
  const pick = (i: number) => {
    if (locked) return;
    setPicked(i);
    if (q.kind === 'read') say(q.card.speak, LANG);
    onAnswer(i === q.answer);
  };
  const state = (i: number) => (!locked ? 'idle' : i === q.answer ? 'correct' : i === picked ? 'wrong' : 'dim') as 'idle' | 'correct' | 'wrong' | 'dim';
  if (q.kind === 'read') {
    return (
      <>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{ko ? '이 글자/규칙은 어떻게 읽을까요?' : 'How is this pronounced?'}</Text>
        <Card style={{ flex: 1, minHeight: 220, padding: 26, marginBottom: 18, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: q.card.letter.length > 6 ? 36 : 72, fontWeight: '800', color: C.text, textAlign: 'center' }}>{q.card.letter}</Text>
          <Text style={{ fontSize: 14.5, color: C.sub, marginTop: 6 }}>{ko ? `예시: ${q.card.ex.t}` : `e.g. ${q.card.ex.t}`}</Text>
        </Card>
        {q.opts.map((o, i) => <Option key={o.letter} n={i + 1} title={ko ? o.soundKo : o.soundEn} state={state(i)} onPress={locked ? undefined : () => pick(i)} />)}
      </>
    );
  }
  if (q.kind === 'listen') {
    return (
      <>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{ko ? '소리를 듣고 알맞은 글자를 골라 보세요' : 'Listen and choose the matching letter'}</Text>
        <Card style={{ flex: 1, minHeight: 220, padding: 26, marginBottom: 18, alignItems: 'center', justifyContent: 'center' }}>
          <Pressable onPress={() => say(q.card.speak, LANG)} style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: C.coral, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="volume-high" size={36} color="#fff" />
          </Pressable>
          <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 12 }}>{q.card.ex.t} ({q.card.ex.m[nl]})</Text>
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {q.opts.map((o, i) => {
            const st = state(i);
            return (
              <Tap key={o.letter} onPress={locked ? undefined : () => pick(i)} style={{ width: '48.5%', marginBottom: 11 }}>
                <View style={{ height: 114, borderRadius: 18, borderWidth: 2, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center', opacity: st === 'dim' ? 0.6 : 1, backgroundColor: st === 'correct' ? C.greenBg : st === 'wrong' ? '#FFF1EF' : '#fff', borderColor: st === 'correct' ? C.greenLine : st === 'wrong' ? '#F3A9A0' : C.line }}>
                  <Text numberOfLines={2} style={{ fontSize: o.letter.length > 6 ? 16 : 26, fontWeight: '800', color: C.text, textAlign: 'center' }}>{o.letter}</Text>
                  {locked ? <Text style={{ fontSize: 12, color: C.sub }}>{ko ? o.soundKo : o.soundEn}</Text> : null}
                </View>
              </Tap>
            );
          })}
        </View>
      </>
    );
  }
  if (q.kind === 'word') {
    return (
      <>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{ko ? '이 영어 단어는 어떻게 읽을까요?' : 'How do you read this English word?'}</Text>
        <Card style={{ flex: 1, minHeight: 220, padding: 26, marginBottom: 18, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: '800', color: C.text }}>{q.word.t}</Text>
          <Text style={{ fontSize: 15, color: C.sub, marginTop: 6 }}>{q.word.m[nl]}</Text>
          <View style={{ marginTop: 12 }}><SpeakerBtn onPress={() => say(q.word.t, LANG)} /></View>
        </Card>
        {q.opts.map((o, i) => <Option key={o.t} n={i + 1} title={o.r} sub={locked ? `${o.t} · ${o.m[nl]}` : undefined} state={state(i)} onPress={locked ? undefined : () => pick(i)} />)}
      </>
    );
  }
  return (
    <>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{ko ? '기초 규칙 확인하기' : 'Check the rule'}</Text>
      <Card style={{ flex: 1, minHeight: 220, padding: 26, marginBottom: 18, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 21, fontWeight: '700', color: C.text, textAlign: 'center', lineHeight: 30 }}>{q.pick.q[nl]}</Text>
      </Card>
      {q.opts.map((o, i) => <Option key={i} n={i + 1} title={o[nl]} state={state(i)} onPress={locked ? undefined : () => pick(i)} />)}
    </>
  );
}

function answerText(q: AlphaQ, nl: NL) {
  const ko = nl === 'ko';
  if (q.kind === 'match') return '';
  if (q.kind === 'read' || q.kind === 'listen') return `${q.card.letter} = ${ko ? q.card.soundKo : q.card.soundEn}`;
  if (q.kind === 'word') return `${q.word.t} = ${q.word.r} (${q.word.m[nl]})`;
  return q.pick.opts[0][nl];
}

export function EnAlphaLessonScreen({ id }: { id: string }) {
  const node = enAlphaNodeById(id) ?? EN_ALPHA_NODES[0];
  const { s, set } = useStore();
  const nav = useNav();
  const { height } = useScreenSize();
  const nl: NL = s.nl ?? 'en', ko = nl === 'ko';
  const isTest = node.kind === 'test';
  const pages: ({ rule: AlphaRule } | { card: AlphaCard })[] = isTest ? [] : [...node.rules.map((rule) => ({ rule })), ...node.cards.map((card) => ({ card }))];

  const [page, setPage] = useState(0);
  const [queue, setQueue] = useState(() => buildEnAlphaQuiz(node));
  const [i, setI] = useState(0);
  const [ok, setOk] = useState<boolean | null>(null);
  const [wrong, setWrong] = useState(0);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useLayoutEffect(() => { if (page >= pages.length) stopAllSpeech(); scroll.current?.scrollTo({ y: 0, animated: false }); }, [i, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const q = queue[i];
  const passed = !isTest || wrong <= node.maxWrong;
  const leave = () => { stopAllSpeech(); nav.back(); };

  const answer = (right: boolean) => {
    if (ok !== null) return;
    playSfx(right ? 'correct' : 'wrong', s.sound);
    setOk(right);
    if (!right) setWrong(wrong + 1);
  };
  const next = () => {
    setOk(null);
    setI(i + 1);
    if (i + 1 < queue.length) return;
    playSfx(!passed ? 'fail' : wrong ? 'complete' : 'perfect', s.sound);
    if (!passed) return;
    const prev = alphaOf(s);
    const doneIds = node.id === EN_ALPHA_TEST
      ? EN_ALPHA_NODES.map((n) => n.id)
      : node.id === EN_ALPHA_TEST_1
        ? [...prev.done, ...EN_ALPHA_CHAPTERS[0].nodes.map((n) => n.id)]
        : [...prev.done, node.id];
    const today = todayStr();
    const xp = prev.done.includes(node.id) ? 5 : 20;
    set({
      enAlpha: { done: [...new Set(doneIds)] },
      xp: s.xp + xp,
      weekXp: s.weekXp.map((x, d) => (d === todayIdx() ? x + xp : x)),
      streak: nextStreak(s.streak, s.lastStudy, today),
      lastStudy: today,
    });
  };
  const retry = () => { setQueue(buildEnAlphaQuiz(node)); setI(0); setWrong(0); setOk(null); };

  if (page < pages.length) {
    const p0 = pages[page];
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingTop: 12, paddingBottom: 12 }}>
          <RoundIcon name={page ? 'chevron-back' : 'close'} size={34} onPress={page ? () => setPage(page - 1) : leave} />
          <Progress value={(page + 1) / pages.length} style={{ flex: 1, marginLeft: 12 }} />
          <Text style={{ marginLeft: 10, color: C.sub, fontSize: 13 }}>{page + 1}/{pages.length}</Text>
        </View>
        <ScrollView ref={scroll} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 18, paddingBottom: 12 }}>
          {'rule' in p0 ? <RulePage rule={p0.rule} nl={nl} /> : <LetterPage card={p0.card} nl={nl} />}
        </ScrollView>
        <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 18 }}>
          <CTA label={page + 1 < pages.length ? (ko ? '다음' : 'Next') : ko ? '연습 문제 풀기' : 'Practice'} onPress={() => { stopAllSpeech(); setPage(page + 1); }} />
        </View>
      </Screen>
    );
  }

  if (!q) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        {passed ? <FullMascot k={LANGS.en.img.done} maxH={height * 0.36} /> : <View style={{ alignItems: 'center', paddingTop: 60 }}><Mascot k={LANGS.en.img.peek} width={170 * IMG[LANGS.en.img.peek].ar} /></View>}
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 10, paddingBottom: 16 }}>
          <Text style={{ fontSize: 26, fontWeight: '800', color: C.coralText, textAlign: 'center' }}>
            {!passed
              ? (ko ? '한 번만 더 도전해요' : 'Try one more time')
              : node.id === EN_ALPHA_TEST
                ? (ko ? '영어 파닉스 기초 마스터 통과!' : 'English phonics mastered!')
                : node.id === EN_ALPHA_TEST_1
                  ? (ko ? '1단원 통과! 2단원이 열렸어요' : 'Part 1 passed! Part 2 unlocked')
                  : ko ? '참 잘했어요!' : 'Well done!'}
          </Text>
          {isTest ? (
            <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, textAlign: 'center', marginTop: 6 }}>
              {ko ? `${queue.length}문제 중 ${queue.length - wrong}개 정답` : `${queue.length - wrong} of ${queue.length} correct`}
            </Text>
          ) : null}
          {passed && node.words.length ? (
            <Card style={{ marginTop: 14, padding: 14 }}>
              <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText, marginBottom: 4 }}>
                🎉 {ko ? '방금 배운 규칙으로 읽을 수 있는 영어!' : 'Real English words you can read now!'}
              </Text>
              {node.words.map((x) => <WordPill key={x.t} word={x} nl={nl} />)}
            </Card>
          ) : null}
        </ScrollView>
        <View style={{ padding: 22, gap: 8 }}>
          {passed && node.id === EN_ALPHA_TEST ? (
            <CTA
              label={ko ? '🏆 수료증 발급받기 (이름 입력)' : '🏆 Claim Pre-A1 Certificate'}
              icon="ribbon"
              onPress={() => {
                const lv = CEFR_LEVELS[0];
                nav.push({
                  name: 'certificates',
                  claim: {
                    tl: 'en',
                    track: s.goal === 'exam' ? 'exam' : 'speak',
                    cefr: lv.cefr,
                    levelKey: 'en:alpha:master',
                    levelTitleKo: '완전 입문 · 영어 파닉스·발음 마스터 (Pre-A1)',
                    levelTitleEn: 'Starter · English Phonics & Pronunciation Mastery (Pre-A1)',
                    summaryKo: lv.summary.ko,
                    summaryEn: lv.summary.en,
                    score: Math.round(((queue.length - wrong) / Math.max(1, queue.length)) * 100),
                  },
                });
              }}
            />
          ) : null}
          {passed ? <CTA label="Continue" onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} /> : <CTA label={ko ? '다시 풀기' : 'Try again'} arrow={false} onPress={retry} />}
        </View>
      </View>
    );
  }

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingTop: 12 }}>
        <RoundIcon name="close" size={34} onPress={leave} />
        <Progress value={(i + (ok !== null ? 1 : 0)) / queue.length} style={{ flex: 1, marginLeft: 12 }} />
        <Text style={{ marginLeft: 10, color: passed ? C.sub : C.coralText, fontWeight: '700', fontSize: 13 }}>{isTest ? `✕ ${wrong}/${node.maxWrong}` : `${i + 1}/${queue.length}`}</Text>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 16, paddingBottom: 8 }}>
        <AlphaQuestion key={i} q={q} locked={ok !== null} onAnswer={answer} nl={nl} />
      </ScrollView>
      {ok !== null ? (
        <View style={{ paddingHorizontal: 22, paddingBottom: 18, paddingTop: 6 }}>
          <Feedback ok={ok} nl={nl} answer={answerText(q, nl)} />
          <CTA label="Continue" arrow={false} onPress={next} />
        </View>
      ) : null}
    </Screen>
  );
}
