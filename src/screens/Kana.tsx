// The Japanese letters course: its map, the lessons (see and trace each letter, then repeat until it sticks),
// the daily review and the tests. What is taught and when it comes back is in src/kana.ts.
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GestureResponderEvent, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { CEFR_LEVELS } from '../certificates';
import { useScreenSize } from '../components/DeviceFrame';
import { G, LANGS, NL } from '../content';
import { IMG } from '../images';
import {
  HIRAGANA_TEST, KANA_GROUPS, KANA_NODES, KATAKANA_TEST, KGroup, KNode, KQ, KRule, KWord, KanaProgress, MASTERED, REVIEW_MAX,
  dueLetters, emptyKana, finished, graded, lessonQuiz, nextNode, nodeById, reviewQuiz, romajiOf, soundOf, testQuiz, tipOf, twin, voiceOf, wordRomaji,
} from '../kana';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { moras } from '../romaji';
import { playSfx } from '../sfx';
import { State, nextStreak, todayIdx, todayStr, useStore } from '../store';
import { C, shadow } from '../theme';
import { CTA, Card, FullMascot, Img, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, say, stopAllSpeech } from '../ui';
import { Feedback, JA_FONT, PANDA_W, PandaHop, WM_NODE, WeekPulse, macImg } from './Daily';

const LANG = 'ja-JP';
const LESSON_XP = 20, REVIEW_XP = 10;
const sayLetter = (l: string) => say(voiceOf(l), LANG);
const kanaOf = (s: State): KanaProgress => s.kana ?? emptyKana;

/**
 * Shared Kana course (hiragana & katakana) for BOTH General and JLPT beginners.
 * Beginners placed at band 0 (or unset) start at Hiragana first; learners placed at N5+ (or who passed the skip test)
 * start at their main course while Level 0 (글자 배우기) stays at the top of the course map.
 */
export function lettersFirst(s: State) {
  if (s.tl !== 'ja' || kanaOf(s).done.includes(HIRAGANA_TEST)) return false;
  const cp = s.course[`ja.${s.goal === 'exam' ? 'exam' : 'speak'}`];
  return (cp?.placementBand ?? 0) === 0;
}

/** What to do now: the letters that are due come before a new lesson. */
function useKana() {
  const { s } = useStore();
  const { isAdmin } = useAuth();
  const k = kanaOf(s), due = dueLetters(k, todayStr()).length, next = nextNode(k);
  const isOpen = (n: KNode) => isAdmin || k.done.includes(n.id) || (n.id === next?.id && !due);
  return { k, due, next, isOpen };
}

const nodeTitle = (n: KNode, nl: NL) => n.title[nl];
const groupOf = (n: KNode) => KANA_GROUPS.find((x) => x.nodes.includes(n))!;

/* ---------- home card and map ---------- */
export function KanaCard() {
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const { k, due, next } = useKana();
  const kata = k.done.includes(HIRAGANA_TEST);
  const part = KANA_NODES.filter((n) => (n.id[0] === 'k') === kata), doneN = part.filter((n) => k.done.includes(n.id)).length;
  const test = kata ? KATAKANA_TEST : HIRAGANA_TEST;
  return (
    <Card style={{ marginHorizontal: 16, marginTop: 14, padding: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }} numberOfLines={1}>
            {s.goal === 'exam' ? (ko ? 'JLPT 준비 코스' : 'JLPT prep course') : ko ? '일상회화 코스' : 'Conversation course'}
          </Text>
          <Text style={{ fontSize: 14, color: C.sub, marginTop: 2 }} numberOfLines={1}>
            {next ? `${kata ? (ko ? '가타카나' : 'Katakana') : ko ? '히라가나' : 'Hiragana'} · ${nodeTitle(next, nl)}` : ko ? '모든 글자를 배웠어요' : 'You have learned every letter'}
          </Text>
        </View>
        <View style={{ backgroundColor: C.coralSoft, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
          <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 12 }}>{ko ? '글자 기초' : 'Letters'}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 10 }}>
        <Progress value={doneN / part.length} style={{ flex: 1 }} />
        <Text style={{ marginLeft: 8, color: C.sub, fontSize: 12.5 }}>{doneN}/{part.length}</Text>
      </View>
      {due ? <Text style={{ fontSize: 13.5, color: C.text, marginBottom: 10, lineHeight: 20 }}>{ko ? `오늘 복습할 글자가 ${due}개 있어요. 복습을 마치면 새 글자가 열려요.` : `${due} letters are due today. New letters open after the review.`}</Text> : null}
      {due ? <CTA label={ko ? `글자 복습 ${Math.min(due, REVIEW_MAX)}개` : `Review ${Math.min(due, REVIEW_MAX)} letters`} icon="refresh" onPress={() => nav.push({ name: 'kanaReview' })} />
        : next ? <CTA label={ko ? '오늘 공부 시작' : "Start today's study"} icon="play" onPress={() => nav.push({ name: 'kanaLesson', id: next.id })} />
        : null}
      {next ? (
        <Pressable onPress={() => nav.push({ name: 'kanaLesson', id: test })} style={{ alignItems: 'center', paddingTop: 10 }}>
          <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 13 }}>{ko ? `${kata ? '가타카나' : '히라가나'}를 이미 알아요 · 시험 보고 건너뛰기` : `I know ${kata ? 'katakana' : 'hiragana'} · Skip with a test`}</Text>
        </Pressable>
      ) : null}
    </Card>
  );
}

/** Active Kana group road shown on Home when the learner is in the introductory letters stage. */
export function KanaCurrentRoad() {
  const { next } = useKana();
  const cur = next ? groupOf(next) : KANA_GROUPS[0];
  const [open, setOpen] = useState(true);
  return <KanaRoad group={cur} current open={open} onToggle={() => setOpen(!open)} />;
}

/** Level 0 of BOTH General Japanese and JLPT course maps: Hiragana & Katakana built right into the course. */
export function KanaCourseSection({ defaultOpen = false, open, onToggle }: { defaultOpen?: boolean; open?: boolean; onToggle?: () => void }) {
  const { isAdmin } = useAuth();
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const { k, next } = useKana();
  const cur = next ? groupOf(next) : null;
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const sectionOpen = open !== undefined ? open : localOpen;
  const toggleSection = () => (onToggle ? onToggle() : setLocalOpen(!localOpen));
  const [openGroup, setOpenGroup] = useState<string | null>(defaultOpen && cur ? cur.title.en : null);
  const doneCount = KANA_NODES.filter((n) => k.done.includes(n.id)).length;
  return (
    <View style={{ marginTop: 20 }}>
      <Pressable onPress={toggleSection} style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ flex: 1, fontSize: 13, fontWeight: '800', color: C.coralText, letterSpacing: 0.5 }}>
          {ko ? `글자 배우기 (히라가나 · 가타카나)${isAdmin ? ` · ${doneCount}/${KANA_NODES.length}` : ''}` : `LETTERS (HIRAGANA & KATAKANA)${isAdmin ? ` · ${doneCount}/${KANA_NODES.length}` : ''}`}
        </Text>
        <Text style={{ fontSize: 12.5, color: C.sub, marginRight: 4 }}>{sectionOpen ? (ko ? '접기' : 'Hide') : (ko ? '펼치기' : 'Show')}</Text>
        <Ionicons name={sectionOpen ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
      </Pressable>
      {sectionOpen ? (
        <View>
          {KANA_GROUPS.map((g0) => (
            <KanaRoad key={g0.title.en} group={g0} current={g0 === cur} open={openGroup === g0.title.en} onToggle={() => setOpenGroup(openGroup === g0.title.en ? null : g0.title.en)} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const ROW = 128, TOP = 64;
function KanaRoad({ group, current, open, onToggle }: { group: KGroup; current: boolean; open: boolean; onToggle: () => void }) {
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const { k, next, isOpen } = useKana();
  const [w, setW] = useState(0);
  const { nodes } = group, H = TOP + nodes.length * ROW + 10;
  const doneN = nodes.filter((n) => k.done.includes(n.id)).length;
  const pos = (i: number) => ({ x: w * (i % 2 ? 0.7 : 0.3), y: TOP + i * ROW + 38 });
  return (
    <View style={{ marginTop: 10 }}>
      <Pressable onPress={onToggle} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: current ? '#fff' : 'transparent', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: current ? '800' : '700', color: current ? C.coralText : C.text }}>{group.title[nl]}</Text>
          <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{ko ? `${doneN} / ${nodes.length} 완료` : `${doneN} / ${nodes.length} done`}</Text>
        </View>
        {current ? <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText, marginRight: 8 }}>{ko ? '지금 여기' : 'You are here'}</Text> : null}
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={C.sub} />
      </Pressable>
      {open ? (
        <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginHorizontal: 12, height: H }}>
          {w ? (
            <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
              {nodes.slice(0, -1).map((n, i) => {
                const a = pos(i), b = pos(i + 1), mx = (a.x + b.x) / 2;
                return <Path key={n.id} d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} stroke={k.done.includes(n.id) ? '#F3A497' : '#EDCDBB'} strokeWidth={5} strokeLinecap="round" fill="none" />;
              })}
            </Svg>
          ) : null}
          {w ? nodes.map((n, i) => {
            const pt = pos(i), done = k.done.includes(n.id), canOpen = isOpen(n), isNext = next?.id === n.id;
            return (
              <Tap key={n.id} onPress={canOpen ? () => nav.push({ name: 'kanaLesson', id: n.id }) : isNext ? () => nav.push({ name: 'kanaReview' }) : undefined} style={{ position: 'absolute', top: pt.y - 42, left: pt.x - 75, width: 150, alignItems: 'center' }}>
                <WeekPulse on={isNext}>
                  <View style={{ opacity: canOpen || isNext ? 1 : 0.55 }}>
                    <Img k={macImg('ja', n.kind === 'test' ? 5 : i % 5)} width={WM_NODE} />
                    {done ? <Ionicons name="checkmark-circle" size={26} color={C.green} style={{ position: 'absolute', right: -4, bottom: 0, backgroundColor: '#fff', borderRadius: 13 }} /> : null}
                    {!canOpen && !isNext ? <Ionicons name="lock-closed" size={18} color="#9C918D" style={{ position: 'absolute', right: 0, bottom: 2 }} /> : null}
                  </View>
                </WeekPulse>
                {isNext ? <View pointerEvents="none" style={{ position: 'absolute', top: -30, left: (150 - PANDA_W) / 2 }}><PandaHop /></View> : null}
                <Text numberOfLines={2} style={[JA_FONT, { fontSize: 13.5, fontWeight: isNext ? '800' : '600', color: isNext ? C.coralText : canOpen ? C.text : C.sub, textAlign: 'center', marginTop: 2 }]}>{isNext ? `${ko ? '오늘' : 'Today'} · ${nodeTitle(n, nl)}` : nodeTitle(n, nl)}</Text>
              </Tap>
            );
          }) : null}
        </View>
      ) : null}
    </View>
  );
}

/* ---------- chart + whole course ---------- */
const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や　ゆ　よ', 'らりるれろ', 'わ　　　を', 'ん　　　　', 'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
const strength = (b: number | undefined) => (!b ? { bg: '#F6EFEC', fg: C.muted } : b >= MASTERED ? { bg: '#CFEFDB', fg: '#1F7F48' } : b >= 2 ? { bg: '#FFF0D2', fg: C.text } : { bg: C.coralSoft, fg: C.text });

function Chart() {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const { k } = useKana();
  const [kata, setKata] = useState(k.done.includes(HIRAGANA_TEST));
  const known = Object.keys(k.box), strong = known.filter((l) => k.box[l][0] >= MASTERED).length;
  const legend: [string, G][] = [[C.coralSoft, { ko: '새로 배움', en: 'New' }], ['#FFF0D2', { ko: '외우는 중', en: 'Learning' }], ['#CFEFDB', { ko: '외웠어요', en: 'Remembered' }]];
  return (
    <Card style={{ padding: 14 }}>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        {[false, true].map((x) => (
          <Pressable key={String(x)} onPress={() => setKata(x)} accessibilityRole="button" accessibilityState={{ selected: kata === x }} style={{ flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 12, backgroundColor: kata === x ? C.coral : 'transparent' }}>
            <Text style={{ fontWeight: '700', color: kata === x ? '#fff' : C.sub }}>{x ? (ko ? '가타카나 ア' : 'Katakana ア') : ko ? '히라가나 あ' : 'Hiragana あ'}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={{ fontSize: 13, color: C.sub, marginBottom: 8 }}>{ko ? `배운 글자 ${known.length}개 · 외운 글자 ${strong}개 · 누르면 소리가 나요` : `${known.length} learned · ${strong} remembered · Tap to listen`}</Text>
      {ROWS.map((r) => (
        <View key={r} style={{ flexDirection: 'row' }}>
          {[...r].map((h, i) => {
            if (h === '　') return <View key={i} style={{ flex: 1, margin: 2 }} />;
            const l = kata ? twin(h) : h, c = strength(k.box[l]?.[0]);
            return (
              <Pressable key={i} onPress={() => sayLetter(l)} accessibilityLabel={`${l} ${romajiOf(l)}`} style={{ flex: 1, margin: 2, borderRadius: 10, backgroundColor: c.bg, alignItems: 'center', paddingVertical: 5 }}>
                <Text style={[JA_FONT, { fontSize: 22, fontWeight: '600', color: c.fg }]}>{l}</Text>
                <Text style={{ fontSize: 10.5, color: C.sub }}>{soundOf(l, nl)}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 14, marginTop: 10 }}>
        {legend.map(([c, t]) => (
          <View key={c} style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 12, height: 12, borderRadius: 4, backgroundColor: c, marginRight: 5 }} /><Text style={{ fontSize: 12, color: C.sub }}>{t[nl]}</Text></View>
        ))}
      </View>
    </Card>
  );
}

export function KanaScreen() {
  const { s } = useStore();
  const nav = useNav();
  const ko = s.nl === 'ko';
  const { next } = useKana();
  const cur = next ? groupOf(next) : null;
  const [open, setOpen] = useState<KGroup | null>(cur);
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 10 }}>
        <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
        <Text style={{ fontSize: 20, fontWeight: '800', color: C.text, marginLeft: 12 }}>{ko ? '글자 배우기' : 'Learn the letters'}</Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={{ paddingHorizontal: 16 }}><Chart /></View>
        <KanaCard />
        <View style={{ paddingHorizontal: 12 }}>
          {KANA_GROUPS.map((x) => <KanaRoad key={x.title.en} group={x} current={x === cur} open={open === x} onToggle={() => setOpen(open === x ? null : x)} />)}
        </View>
      </ScrollView>
    </Screen>
  );
}

/* ---------- learning cards ---------- */
/** Trace the pale letter with a finger. Not graded. */
function WritePad({ letter, size = 210 }: { letter: string; size?: number }) {
  const { s } = useStore();
  const ko = s.nl === 'ko';
  const [lines, setLines] = useState<string[]>([]);
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const point = (e: GestureResponderEvent) => {
    const { locationX: x, locationY: y, pageX, pageY } = e.nativeEvent;
    if (Platform.OS !== 'web') return `${x.toFixed(1)} ${y.toFixed(1)}`;
    // On the web a tablet enlarges the whole page, so measure the box as it is drawn.
    const r = (box.current as unknown as HTMLElement).getBoundingClientRect(), k = size / r.width;
    return `${((pageX - window.scrollX - r.left) * k).toFixed(1)} ${((pageY - window.scrollY - r.top) * k).toFixed(1)}`;
  };
  const font = letter.length > 1 ? size * 0.44 : size * 0.76;
  return (
    <View style={{ alignItems: 'center' }}>
      <View ref={box} accessibilityLabel={ko ? `${letter} 따라 쓰기` : `Trace ${letter}`}
        onStartShouldSetResponder={() => true} onMoveShouldSetResponder={() => true} onResponderTerminationRequest={() => false}
        onResponderGrant={(e) => { const p = point(e); setLines((a) => [...a, `M${p} L${p}`]); }}
        onResponderMove={(e) => { const p = point(e); setLines((a) => [...a.slice(0, -1), `${a[a.length - 1]} L${p}`]); }}
        style={[{ width: size, height: size, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.line, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }, Platform.OS === 'web' ? ({ touchAction: 'none', userSelect: 'none', cursor: 'crosshair' } as object) : null]}>
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
          <View style={{ position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: C.line }} />
          <View style={{ position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: C.line }} />
          <Text style={[JA_FONT, { fontSize: font, lineHeight: font * 1.25, color: '#E9D9D2', fontWeight: '500' }]}>{letter}</Text>
        </View>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Svg width={size} height={size}>{lines.map((d, i) => <Path key={i} d={d} stroke={C.coral} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}</Svg>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 4 }}>
        <Pressable onPress={() => setLines([])} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, opacity: lines.length ? 1 : 0.4 }}>
          <Ionicons name="refresh" size={15} color={C.coralText} />
          <Text style={{ marginLeft: 5, color: C.coralText, fontWeight: '600', fontSize: 13.5 }}>{ko ? '지우고 다시 쓰기' : 'Clear'}</Text>
        </Pressable>
        {lines.length > 0 ? (
          <Text style={{ fontSize: 13, fontWeight: '700', color: C.green }}>✓ {ko ? '잘 쓰고 있어요!' : 'Nice stroke!'}</Text>
        ) : null}
      </View>
    </View>
  );
}

function LetterCard({ letter, example }: { letter: string; example?: KWord }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  useEffect(() => { sayLetter(letter); }, [letter]);
  const tip = tipOf(letter, nl);
  return (
    <>
      <Card style={{ padding: 16, marginBottom: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[JA_FONT, { fontSize: letter.length > 1 ? 60 : 84, lineHeight: 104, fontWeight: '600', color: C.text, minWidth: 110, textAlign: 'center' }]}>{letter}</Text>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontSize: 26, fontWeight: '800', color: C.coralText }}>{soundOf(letter, nl)}</Text>
          </View>
          <SpeakerBtn size={38} onPress={() => sayLetter(letter)} />
        </View>
        {tip ? <Text style={{ fontSize: 14.5, color: C.text, lineHeight: 21, marginTop: 4 }}>💡 {tip}</Text> : null}
        {example ? <WordLine word={example} /> : null}
      </Card>
      <Text style={{ textAlign: 'center', fontSize: 14, color: C.sub, marginBottom: 8 }}>{ko ? '흐린 글자 위에 손가락으로 따라 써 보세요' : 'Trace the pale letter with your finger'}</Text>
      <WritePad key={letter} letter={letter} />
    </>
  );
}

function WordLine({ word }: { word: KWord }) {
  const { s } = useStore();
  return (
    <Pressable onPress={() => say(word.t, LANG)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginTop: 10 }}>
      <Ionicons name="volume-medium" size={19} color={C.coral} style={{ marginRight: 10 }} />
      <Text style={[JA_FONT, { fontSize: 21, fontWeight: '600', color: C.text }]}>{word.t}</Text>
      <Text style={{ fontSize: 14, color: C.sub, marginLeft: 10, flexShrink: 1 }}>{wordRomaji(word.t)} · {word.m[s.nl ?? 'en']}</Text>
    </Pressable>
  );
}

function RuleCard({ rule }: { rule: KRule }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en';
  return (
    <Card style={{ flex: 1, minHeight: 420, padding: 26, justifyContent: 'space-between' }}>
      <View>
        <Text style={{ fontSize: 24, fontWeight: '800', color: C.text }}>{rule.title[nl]}</Text>
        <Text style={{ fontSize: 17, color: C.text, lineHeight: 28, marginTop: 14 }}>{rule.text[nl]}</Text>
      </View>
      <View style={{ marginTop: 20 }}>
        {rule.ex.map((x) => <WordLine key={x.t} word={x} />)}
      </View>
    </Card>
  );
}

/* ---------- questions ---------- */
const subjectOf = (q: KQ) => (q.kind === 'pick' || q.kind === 'match' ? null : 'letter' in q ? q.letter : q.word.t);
/** Text shown after a wrong answer. */
function answerText(q: KQ, nl: NL) {
  if (q.kind === 'match') return '';
  if (q.kind === 'pick') return q.pick.opts[0][nl];
  if ('letter' in q) return q.kind === 'pair' ? `${twin(q.letter)} = ${q.letter} (${soundOf(q.letter, nl)})` : `${q.letter} = ${soundOf(q.letter, nl)}`;
  return `${q.word.t} = ${wordRomaji(q.word.t)} · ${q.word.m[nl]}`;
}

/** Fun letter <-> sound pair matching game for beginners. */
function KanaMatch({ letters, locked, onAnswer }: { letters: string[]; locked: boolean; onAnswer: (ok: boolean) => void }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const [rightOrder] = useState(() => {
    const idx = letters.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  });
  const [selL, setSelL] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongR, setWrongR] = useState<number | null>(null);
  const [area, setArea] = useState(0);
  const pickLeft = (i: number) => {
    if (locked || matched.includes(i)) return;
    setSelL(i); setWrongR(null); sayLetter(letters[i]);
  };
  const pickRight = (origIdx: number) => {
    if (locked || selL === null || matched.includes(origIdx)) return;
    if (selL === origIdx) {
      playSfx('correct', s.sound);
      const next = [...matched, origIdx];
      setMatched(next); setSelL(null); setWrongR(null);
      if (next.length === letters.length) onAnswer(true);
    } else {
      playSfx('wrong', s.sound);
      setWrongR(origIdx);
    }
  };
  const n = letters.length;
  const MIN_CARD = 88;
  const gap = 10;
  const h = Math.max(MIN_CARD, Math.floor((area - gap * (n - 1)) / n));
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 14, textAlign: 'center', fontWeight: '600' }}>
        {ko ? '글자와 소리를 짝지어 보세요!' : 'Match each letter with its sound!'}
      </Text>
      <View style={{ flex: 1, minHeight: n * (MIN_CARD + gap) }} onLayout={(e) => setArea(e.nativeEvent.layout.height)}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1, gap }}>
            {letters.map((l, i) => {
              const done = matched.includes(i), active = selL === i;
              return (
                <Tap key={l} onPress={() => pickLeft(i)}>
                  <View style={{ height: h, borderRadius: 18, borderWidth: 2, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.greenBg : active ? C.coralSoft : '#fff', borderColor: done ? C.greenLine : active ? C.coral : C.line, opacity: done ? 0.55 : 1 }}>
                    <Text style={[JA_FONT, { fontSize: 40, fontWeight: '700', color: done ? C.green : C.text }]}>{l}</Text>
                  </View>
                </Tap>
              );
            })}
          </View>
          <View style={{ flex: 1, gap }}>
            {rightOrder.map((origIdx) => {
              const l = letters[origIdx], done = matched.includes(origIdx), bad = wrongR === origIdx;
              return (
                <Tap key={l} onPress={() => pickRight(origIdx)}>
                  <View style={{ height: h, borderRadius: 18, borderWidth: 2, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.greenBg : bad ? '#FFF1EF' : '#fff', borderColor: done ? C.greenLine : bad ? '#F3A9A0' : C.line, opacity: done ? 0.55 : 1 }}>
                    <Text style={{ fontSize: 21, fontWeight: '700', color: done ? C.green : C.text }}>{soundOf(l, nl)}</Text>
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

function Question({ q, locked, onAnswer }: { q: KQ; locked: boolean; onAnswer: (ok: boolean) => void }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const [picked, setPicked] = useState<number | null>(null);
  const heard = q.kind === 'listen' || q.kind === 'spell';
  const speak = () => { if ('letter' in q) sayLetter(q.letter); else if ('word' in q) say(q.word.t, LANG); };
  useEffect(() => { if (heard) speak(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (q.kind === 'match') return <KanaMatch letters={q.letters} locked={locked} onAnswer={onAnswer} />;
  const pick = (i: number) => { if (locked || !('answer' in q)) return; setPicked(i); if (!heard) speak(); onAnswer(i === q.answer); };
  const state = (i: number) => (!locked || !('answer' in q) ? 'idle' : i === q.answer ? 'correct' : i === picked ? 'wrong' : 'dim') as 'idle' | 'correct' | 'wrong' | 'dim';
  const ask: Record<Exclude<KQ['kind'], 'match'>, string> = ko
    ? { read: '이 글자는 어떻게 읽어요?', listen: '듣고 맞는 글자를 골라 보세요', find: '이 소리의 글자를 골라 보세요', pair: '소리가 같은 글자를 골라 보세요', word: '이 단어는 어떻게 읽어요?', spell: '듣고 글자를 순서대로 눌러 보세요', pick: '맞는 답을 골라 보세요' }
    : { read: 'How is this letter read?', listen: 'Listen and choose the letter', find: 'Which letter makes this sound?', pair: 'Which letter has the same sound?', word: 'How is this word read?', spell: 'Listen and tap the letters in order', pick: 'Choose the right answer' };
  const big = (t: string, size: number) => <Text style={[JA_FONT, { fontSize: size, lineHeight: size * 1.3, fontWeight: '600', color: C.text, textAlign: 'center' }]}>{t}</Text>;
  const speaker = <Pressable onPress={speak} accessibilityRole="button" accessibilityLabel={ko ? '다시 듣기' : 'Listen again'} style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: C.coral, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="volume-high" size={38} color="#fff" /></Pressable>;
  return (
    <>
      <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{ask[q.kind]}</Text>
      <Card style={{ ...(q.kind === 'spell' ? { minHeight: 160 } : { flex: 1, minHeight: 220 }), padding: 24, marginBottom: 18, alignItems: 'center', justifyContent: 'center' }}>
        {q.kind === 'read' ? big(q.letter, 84) : q.kind === 'pair' ? big(twin(q.letter), 84) : q.kind === 'listen' ? speaker
          : q.kind === 'find' ? <Text style={{ fontSize: 40, fontWeight: '800', color: C.text }}>{soundOf(q.letter, nl)}</Text>
          : q.kind === 'word' ? big(q.word.t, 40)
          : q.kind === 'spell' ? <>{speaker}<Text style={{ fontSize: 15, color: C.sub, marginTop: 10 }}>{q.word.m[nl]}</Text></>
          : <Text style={[JA_FONT, { fontSize: 18, fontWeight: '700', color: C.text, textAlign: 'center', lineHeight: 27 }]}>{(q as Extract<KQ, { kind: 'pick' }>).pick.q[nl]}</Text>}
      </Card>
      {q.kind === 'spell' ? <Spell q={q} locked={locked} onAnswer={onAnswer} />
        : q.kind === 'listen' || q.kind === 'find' || q.kind === 'pair' ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {q.opts.map((o, i) => {
              const st = state(i);
              return (
                <Tap key={o} onPress={locked ? undefined : () => pick(i)} style={{ width: '48.5%', marginBottom: 11 }}>
                  <View style={{ height: 118, borderRadius: 18, borderWidth: 2, alignItems: 'center', justifyContent: 'center', opacity: st === 'dim' ? 0.6 : 1, backgroundColor: st === 'correct' ? C.greenBg : st === 'wrong' ? '#FFF1EF' : '#fff', borderColor: st === 'correct' ? C.greenLine : st === 'wrong' ? '#F3A9A0' : C.line }}>
                    <Text style={[JA_FONT, { fontSize: 44, lineHeight: 56, fontWeight: '600', color: C.text }]}>{o}</Text>
                    {locked ? <Text style={{ fontSize: 13, color: C.sub }}>{soundOf(o, nl)}</Text> : null}
                  </View>
                </Tap>
              );
            })}
          </View>
        ) : q.opts.map((o, i) => <Option key={i} n={i + 1} title={typeof o !== 'string' ? o[nl] : q.kind === 'read' ? soundOf(o, nl) : o} state={state(i)} onPress={locked ? undefined : () => pick(i)} />)}
    </>
  );
}

function Spell({ q, locked, onAnswer }: { q: Extract<KQ, { kind: 'spell' }>; locked: boolean; onAnswer: (ok: boolean) => void }) {
  const [sel, setSel] = useState<number[]>([]);
  const right = moras(q.word.t);
  const add = (i: number) => {
    const next = [...sel, i];
    setSel(next);
    if (next.length === right.length) onAnswer(next.map((x) => q.tiles[x]).join('') === q.word.t);
  };
  const tile = (t: string, on: boolean, onPress?: () => void, key?: number) => (
    <Tap key={key} onPress={onPress} style={{ margin: 4 }}>
      <View style={{ minWidth: 52, height: 54, paddingHorizontal: 10, borderRadius: 13, borderWidth: 1.5, borderColor: C.line, backgroundColor: on ? '#FCDCD5' : '#fff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[JA_FONT, { fontSize: 25, lineHeight: 34, fontWeight: '600', color: C.text }]}>{t}</Text>
      </View>
    </Tap>
  );
  return (
    <>
      <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', minHeight: 62, marginBottom: 14 }}>
        {right.map((_, i) => (i < sel.length ? tile(q.tiles[sel[i]], true, locked ? undefined : () => setSel(sel.filter((__, x) => x !== i)), i)
          : <View key={i} style={{ width: 52, height: 54, margin: 4, borderRadius: 13, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#E3CFC7' }} />))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' }}>
        {q.tiles.map((t, i) => <View key={i} style={{ opacity: sel.includes(i) ? 0.2 : 1 }}>{tile(t, false, locked || sel.includes(i) ? undefined : () => add(i))}</View>)}
      </View>
    </>
  );
}

/* ---------- lesson, test, review ---------- */
type Run = { mode: 'lesson' | 'test' | 'review'; node?: KNode };
type Page = { rule: KRule } | { letter: string };

function KanaRun({ mode, node }: Run) {
  const { s, set } = useStore();
  const nav = useNav();
  const { height } = useScreenSize();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const k = kanaOf(s);
  const make = () => (mode === 'review' ? reviewQuiz(k, todayStr()) : mode === 'test' ? testQuiz(node!) : lessonQuiz(node!, k));
  const pages: Page[] = mode === 'lesson' ? [...node!.rules.map((rule) => ({ rule })), ...node!.letters.map((letter) => ({ letter }))] : [];
  const [page, setPage] = useState(0);
  const [queue, setQueue] = useState(make);
  const [i, setI] = useState(0);
  const [first] = useState(queue.length); // questions before any were repeated
  const [ok, setOk] = useState<boolean | null>(null);
  const [wrong, setWrong] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useLayoutEffect(() => { if (page >= pages.length) stopAllSpeech(); scroll.current?.scrollTo({ y: 0, animated: false }); }, [i, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const q = queue[i], isTest = mode === 'test';
  const passed = !isTest || wrong <= node!.maxWrong;
  const leave = () => { stopAllSpeech(); nav.back(); };

  const answer = (right: boolean) => {
    if (ok !== null) return;
    playSfx(right ? 'correct' : 'wrong', s.sound);
    setOk(right);
    const letter = 'letter' in q ? q.letter : null, subject = subjectOf(q);
    if (!right) {
      setWrong(wrong + 1);
      if (subject && !missed.includes(subject)) setMissed([...missed, subject]);
      // Practice: a missed question comes back soon until it is right, and a letter once more later on.
      if (!isTest) setQueue((a) => { const b = [...a]; b.splice(Math.min(b.length, i + 4), 0, q); if (letter && !missed.includes(letter)) b.splice(Math.min(b.length, i + 9), 0, q); return b; });
    }
    // In a review each letter is graded on its first answer, and saved at once.
    if (mode === 'review' && letter && k.box[letter]?.[1] <= todayStr()) set({ kana: graded(k, letter, right, todayStr()) });
    if (isTest && letter && !right && k.box[letter]) set({ kana: graded(k, letter, false, todayStr()) });
  };
  const next = () => {
    setOk(null); setI(i + 1);
    if (i + 1 < queue.length) return;
    playSfx(!passed ? 'fail' : wrong ? 'complete' : 'perfect', s.sound);
    if (!passed) return;
    const today = todayStr(), firstTime = node && !k.done.includes(node.id);
    let after = node ? finished(k, node, today) : k;
    if (mode !== 'review') for (const l of missed) if (after.box[l]) after = graded(after, l, false, today);
    const xp = mode === 'review' ? REVIEW_XP : firstTime ? LESSON_XP : 5;
    set({ kana: after, xp: s.xp + xp, weekXp: s.weekXp.map((x, d) => (d === todayIdx() ? x + xp : x)), streak: nextStreak(s.streak, s.lastStudy, today), lastStudy: today });
  };
  const retry = () => { setQueue(make()); setTries(tries + 1); setI(0); setWrong(0); setMissed([]); setOk(null); };

  if (page < pages.length) {
    const p = pages[page];
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingTop: 12, paddingBottom: 12 }}>
          <RoundIcon name={page ? 'chevron-back' : 'close'} size={34} onPress={page ? () => setPage(page - 1) : leave} />
          <Progress value={(page + 1) / pages.length} style={{ flex: 1, marginLeft: 12 }} />
          <Text style={{ marginLeft: 10, color: C.sub, fontSize: 13 }}>{page + 1}/{pages.length}</Text>
        </View>
        <ScrollView ref={scroll} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 18, paddingBottom: 8 }}>
          {'rule' in p ? <RuleCard rule={p.rule} /> : <LetterCard letter={p.letter} example={node!.words.find((x) => moras(x.t).includes(p.letter))} />}
        </ScrollView>
        <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 18 }}>
          <CTA label={page + 1 < pages.length ? (ko ? '다음' : 'Next') : ko ? '반복 문제 풀기' : 'Practice'} onPress={() => { stopAllSpeech(); setPage(page + 1); }} />
        </View>
      </Screen>
    );
  }

  if (!q) {
    const weak = [...new Set(missed)], more = mode === 'review' ? dueLetters(k, todayStr()).length : 0;
    const opened = node?.id === HIRAGANA_TEST && passed;
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        {passed ? <FullMascot k={LANGS.ja.img.done} maxH={height * 0.4} /> : <View style={{ alignItems: 'center', paddingTop: 60 }}><Mascot k={LANGS.ja.img.peek} width={170 * IMG[LANGS.ja.img.peek].ar} /></View>}
        <View style={{ paddingHorizontal: 24, marginTop: 12 }}>
          <Text style={{ fontSize: 27, fontWeight: '800', color: C.coralText, textAlign: 'center' }}>{!passed ? (ko ? '한 번만 더 해 봐요' : 'One more try') : isTest ? (ko ? '시험 통과!' : 'You passed!') : mode === 'review' ? (ko ? '복습 끝!' : 'Review done!') : ko ? '참 잘했어요!' : 'Well done!'}</Text>
          {isTest ? <Text style={{ fontSize: 16, fontWeight: '600', color: C.text, textAlign: 'center', marginTop: 8 }}>{ko ? `${first}문제 중 ${first - wrong}개 정답` : `${first - wrong} of ${first} correct`}</Text> : null}
          <Text style={{ fontSize: 14.5, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 22 }}>
            {!passed ? (ko ? `${node!.maxWrong}개까지 틀려도 통과해요. 문제는 매번 새로 나와요.` : `You may miss up to ${node!.maxWrong}. The questions change every time.`)
              : opened ? (ko ? '이제 코스가 열렸어요. 가타카나도 조금씩 배워요.' : 'Your course is open now. Learn katakana little by little too.')
              : ko ? '배운 글자는 1일, 3일, 7일, 14일, 30일 뒤에 다시 나와요.' : 'Letters come back after 1, 3, 7, 14 and 30 days.'}
          </Text>
          {passed && node?.words.length ? (
            <Card style={{ marginTop: 14, padding: 14 }}>
              <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText, marginBottom: 4 }}>
                🎉 {ko ? '방금 배운 글자로 읽을 수 있는 일본어!' : 'Real Japanese words you can read now!'}
              </Text>
              {node.words.slice(0, 4).map((x) => <WordLine key={x.t} word={x} />)}
            </Card>
          ) : null}
          {weak.length ? (
            <View style={{ marginTop: 14 }}>
              <Text style={{ fontSize: 13, color: C.sub, textAlign: 'center', marginBottom: 6 }}>{ko ? '조금 더 보면 좋은 글자' : 'Worth another look'}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                {weak.slice(0, 8).map((x) => <Pressable key={x} onPress={() => (nodeOfLetter(x) ? sayLetter(x) : say(x, LANG))} style={{ backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, margin: 4, alignItems: 'center', ...shadow }}><Text style={[JA_FONT, { fontSize: 21, fontWeight: '600', color: C.text }]}>{x}</Text><Text style={{ fontSize: 11.5, color: C.sub }}>{nodeOfLetter(x) ? soundOf(x, nl) : wordRomaji(x)}</Text></Pressable>)}
              </View>
            </View>
          ) : null}
        </View>
        <View style={{ flex: 1 }} />
        <View style={{ padding: 22, gap: 8 }}>
          {passed && (node?.id === HIRAGANA_TEST || node?.id === KATAKANA_TEST) ? (
            <CTA
              label={ko ? '🏆 수료증 발급받기 (이름 입력)' : '🏆 Claim Pre-A1 Certificate'}
              icon="ribbon"
              onPress={() => {
                const lv = CEFR_LEVELS[0];
                const isKataNode = node.id === KATAKANA_TEST;
                nav.push({
                  name: 'certificates',
                  claim: {
                    tl: 'ja',
                    track: s.goal === 'exam' ? 'exam' : 'speak',
                    cefr: lv.cefr,
                    levelKey: `ja:kana:${node.id}`,
                    levelTitleKo: isKataNode ? '완전 입문 · 가타카나 마스터 (Pre-A1)' : '완전 입문 · 히라가나 마스터 (Pre-A1)',
                    levelTitleEn: isKataNode ? 'Starter · Katakana Mastery (Pre-A1)' : 'Starter · Hiragana Mastery (Pre-A1)',
                    summaryKo: lv.summary.ko,
                    summaryEn: lv.summary.en,
                    score: Math.round(((first - wrong) / Math.max(1, first)) * 100),
                  },
                });
              }}
            />
          ) : null}
          {passed && more ? <CTA label={ko ? `남은 글자 ${more}개 복습하기` : `Review ${more} more`} arrow={false} onPress={retry} /> : passed ? <CTA label="Continue" onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} /> : <CTA label={ko ? '다시 풀기' : 'Try again'} arrow={false} onPress={retry} />}
          {!passed || more ? <Pressable onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} style={{ alignItems: 'center', paddingVertical: 8 }}><Text style={{ color: C.coralText, fontWeight: '700', fontSize: 15 }}>{ko ? '홈으로' : 'Home'}</Text></Pressable> : null}
        </View>
      </View>
    );
  }
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingTop: 12 }}>
        <RoundIcon name="close" size={34} onPress={leave} />
        <Progress value={(i + (ok !== null ? 1 : 0)) / queue.length} style={{ flex: 1, marginLeft: 12 }} />
        <Text style={{ marginLeft: 10, color: passed ? C.sub : C.coralText, fontWeight: '700', fontSize: 13 }}>{isTest ? `✕ ${wrong}/${node!.maxWrong}` : `${i + 1}/${queue.length}`}</Text>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 16, paddingBottom: 8 }}>
        <Question key={`${tries}-${i}`} q={q} locked={ok !== null} onAnswer={answer} />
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
const nodeOfLetter = (x: string) => KANA_NODES.some((n) => n.letters.includes(x));

export function KanaLessonScreen({ id }: { id: string }) {
  const node = nodeById(id)!;
  return <KanaRun mode={node.kind} node={node} />;
}
export function KanaReviewScreen() { return <KanaRun mode="review" />; }
