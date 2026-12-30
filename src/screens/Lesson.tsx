import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lessonBuilds } from '../builds';
import { pinyin } from '../pinyin';
import { romajiOf } from '../readings';
import { Build, G, Lang, NL, STEP_KEYS, STEP_NAMES, Unit } from '../content';
import { useCourse } from '../course';
import { EXAM_ASK, examMap, hasExamMap, wordSpeech } from '../daily';
import { buildMockTest } from '../mockTests';
import { tr } from '../i18n';
import { IMG, ImgKey } from '../images';
import { Mode, useNav } from '../nav';
import { playSfx, preloadSfx } from '../sfx';
import { canAccessNode } from '../lib/accessControl';
import { safeQuizHint } from '../lib/quizEngine';
import { courseKey, emptyCourse, useStore, useSubscription } from '../store';
import { C, shadow } from '../theme';
import { BigRound, Block, CTA, Card, FullMascot, Hearts, Img, Mascot, Option, Progress, RoundIcon, SpeakerBtn, Wave, say } from '../ui';
import { hasFixedOption, shuffle } from '../lib/shuffle';
import { useMatchPairs } from '../lib/useMatchPairs';
import { pickOthers } from './Onboarding';

/** What stands under a word or block: pinyin for Chinese, romaji for Japanese. */
const under = (code: string, t: string) => (code === 'zh' ? pinyin(t) : code === 'ja' ? romajiOf(t) : undefined);

type Ex = (
  | { k: 'flash'; w: number }
  | { k: 'word'; w: number; opts: number[] }
  | { k: 'listen'; a: number; opts: number[] }
  | { k: 'dialogue'; opts: number[] }
  | { k: 'fill' }
  | { k: 'build'; b: number; B?: Build }
  | { k: 'speak'; sp: number }
  | { k: 'match' }
  | { k: 'exam'; e: number; opts: number[] }
) & { u?: number }; // u: the course lesson the question comes from (skip test only)

const wordQ = (w: number): Ex => ({ k: 'word', w, opts: shuffle([w, ...pickOthers(w, 3)]) });
const listenQ = (a: number): Ex => ({ k: 'listen', a, opts: shuffle([0, 1, 2, 3]) });

const examQ = (e: number): Ex => ({ k: 'exam', e, opts: shuffle([0, 1, 2, 3]) });

export const SKIP_QUESTIONS = 20;
export const SKIP_LIVES = 5; // the 5th wrong answer fails the skip test

/** The skip test: SKIP_QUESTIONS random questions from every written lesson before `target`. */
function skipItems(units: Unit[], target: number): Ex[] {
  const pool: Ex[] = [];
  const slice = units.slice(0, target);
  const source = slice.some((x) => !x.soon) ? slice : units.slice(0, Math.min(3, units.length));
  source.forEach((x, u) => {
    if (x.soon) return;
    x.words.forEach((_, w) => pool.push({ ...wordQ(w), u }));
    x.listen.forEach((_, a) => pool.push({ k: 'listen', a, opts: shuffle([0, 1, 2, 3]), u }));
    x.builds.forEach((_, b) => pool.push({ k: 'build', b, u }));
    pool.push({ k: 'fill', u });
  });
  return shuffle(pool).slice(0, SKIP_QUESTIONS);
}

function buildItems(step: number, mode: Mode, missed: number[], units: Unit[] | null, target: number, L: Lang, u: number): Ex[] {
  if (mode === 'skip') return skipItems(units ?? [], target);
  if (mode === 'review') return (missed.length ? missed : [0, 1, 2, 3]).map(wordQ);
  if (mode === 'mock') return [listenQ(0), wordQ(1), wordQ(3), { k: 'build', b: 0 }, listenQ(2), wordQ(4), { k: 'fill' }, listenQ(3), wordQ(5), { k: 'build', b: 1 }];
  const isExamUnit = /^(hsk|n[1-5]_|ukbi_|opi_|id_u|id_o|flex_|tys_|tr_|lr_|sw_|en_)/.test(units?.[u]?.id ?? '');
  const matchStep: Ex[] = isExamUnit ? [{ k: 'match' }] : [];
  switch (step) {
    case 0: return [{ k: 'flash', w: 0 }, { k: 'flash', w: 1 }, { k: 'flash', w: 2 }, wordQ(0), wordQ(1), wordQ(2), { k: 'flash', w: 3 }, { k: 'flash', w: 4 }, { k: 'flash', w: 5 }, wordQ(3), wordQ(4), wordQ(5)];
    case 1: return [listenQ(0), listenQ(2), ...shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4).map(wordQ), ...matchStep];
    case 2: return [{ k: 'dialogue', opts: shuffle([0, 1, 2, 3]) }, { k: 'fill' }];
    case 3: return lessonBuilds(L, (units ?? []).slice(0, u)).map((B, b) => ({ k: 'build', b, B }));
    case 4: return [{ k: 'speak', sp: 0 }, { k: 'speak', sp: 1 }];
    default: return shuffle([listenQ(1), wordQ(0), wordQ(2), wordQ(5), { k: 'build', b: 0 }, { k: 'fill' }, listenQ(3), { k: 'build', b: 1 },
      // JLPT lessons: the two written exam questions and one kanji reading
      ...(L.exam?.length ? [...L.exam.map((_, e) => e).filter((e) => L.exam![e].kind !== 'reading'), ...shuffle(L.exam.map((_, e) => e).filter((e) => L.exam![e].kind === 'reading')).slice(0, 1)].map(examQ) : [])]);
  }
}

/** Lesson test (step 6): share of correct answers needed to pass. */
const PASS_PERCENT = 70;
const XP: Record<Ex['k'], number> = { flash: 0, word: 10, listen: 10, dialogue: 10, fill: 15, build: 15, speak: 15, match: 15, exam: 15 };

/* ---------- shared chrome ---------- */
type Chrome = { label: string; progress: number; lives: number; onClose: () => void };

/** eng01 style: X · "Step 1/6" · progress · ♥5 */
function TopBar({ label, progress, lives, onClose }: Chrome) {
  return (
    <View style={{ paddingHorizontal: 18, paddingTop: 6 }}>
      <Text style={{ textAlign: 'center', color: C.sub, fontSize: 14 }}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
        <RoundIcon name="close" size={34} onPress={onClose} />
        <Progress value={progress} style={{ flex: 1, marginHorizontal: 12 }} />
        <Hearts n={lives} />
      </View>
    </View>
  );
}

/** chi01 style: mascot on top, white card "Step 2/6 · LISTENING QUIZ ♥ 5 lives" overlapping it. */
function MascotHeader({ img, label, progress, lives, onClose, coral }: Chrome & { img: ImgKey; coral?: boolean }) {
  return (
    <View>
      {coral ? <LinearGradient colors={['#F9937A', '#FA9C7D']} style={{ position: 'absolute', left: 0, right: 0, top: -200, height: 200 + 250 / IMG[img].ar + 30 }} /> : null}
      <View style={{ position: 'absolute', left: 16, top: 4, zIndex: 3 }}><RoundIcon name="close" size={34} onPress={onClose} /></View>
      <View style={{ alignItems: 'center' }}>
        <Mascot k={img} width={250} />
      </View>
      <View style={{ marginHorizontal: 18, marginTop: -14, backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, ...shadow }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14.5, fontWeight: '600', color: C.text }}>{label}</Text>
          <Hearts n={lives} label="lives" />
        </View>
        <Progress value={progress} style={{ marginTop: 9 }} />
      </View>
    </View>
  );
}

function Feedback({ ok, xp, answer }: { ok: boolean | null; xp: number; answer?: string }) {
  const { s } = useStore();
  if (ok === null) return null;
  return ok ? (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.greenBg, borderWidth: 1, borderColor: '#BFE8CD', borderRadius: 12, paddingVertical: 10, marginBottom: 10 }}>
      <Ionicons name="checkmark-circle" size={20} color={C.green} />
      <Text style={{ color: C.green, fontWeight: '600', fontSize: 15.5, marginLeft: 6 }}>Correct! +{xp} XP</Text>
    </View>
  ) : (
    <View style={{ backgroundColor: '#FFF0EE', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10 }}>
      <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 14.5, textAlign: 'center' }}>{tr('wrong', s.nl ?? 'en')} {answer}</Text>
    </View>
  );
}

/* ---------- the player ---------- */
export function LessonScreen({ step, mode = 'lesson', target = 0, mockLevel, mockSet }: { step: number; mode?: Mode; target?: number; mockLevel?: number; mockSet?: number }) {
  const { s, set } = useStore();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const nl: NL = s.nl ?? 'en';
  const { L: cur, base, units, u: unitIdx, ck, key } = useCourse();
  const [seed, setSeed] = useState(0);
  const mockData = useMemo(
    () => (mode === 'mock' ? buildMockTest(s.tl, mockLevel ?? 0, mockSet ?? 1, units, cur, s.exam) : null),
    [mode, s.tl, s.exam, mockLevel, mockSet, units, cur, seed], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const activeUnits = mockData?.units ?? units;
  // Resume: an unfinished lesson step picks up at the saved question, in the same question order.
  const saved = mode === 'lesson' && s.resume && s.resume.key === key && s.resume.step === step ? s.resume : null;
  const reShuffleMock = (list: Ex[]) => list.map((it) => ('opts' in it ? { ...it, opts: shuffle(it.opts) } : it));
  const items = useMemo(
    () => (saved ? (saved.items as Ex[]) : mockData ? reShuffleMock(mockData.items as Ex[]) : buildItems(step, mode, s.missed[key] ?? [], units, target, cur, unitIdx)),
    [step, mode, seed, mockData], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const [i, setI] = useState(saved?.i ?? 0);
  const [askLeave, setAskLeave] = useState(false);
  const [lives, setLives] = useState(mode === 'skip' ? SKIP_LIVES : 5);
  const [ok, setOk] = useState<boolean | null>(null);
  const [answer, setAnswer] = useState('');
  const [tally, setTally] = useState({ xp: 0, right: 0, total: 0 });
  const [missedNow, setMissedNow] = useState<number[]>([]);
  const [failed, setFailed] = useState<'' | 'lives' | 'test' | 'skip'>('');

  const ex = items[i];
  // A skip-test or multi-unit mock question shows the content of the lesson it was drawn from.
  const L: Lang = useMemo(() => (ex?.u !== undefined && activeUnits ? { ...base, ...activeUnits[ex.u] } : cur), [ex, activeUnits, base, cur]);
  const mockTitle = mockData ? (nl === 'ko' ? `${mockData.label} 모의고사 ${mockSet ?? 1}회` : `${mockData.label} · Mock ${mockSet ?? 1}`) : 'Mock Test';
  const stepLabel = mode === 'skip' ? `Skip Test · ${i + 1}/${items.length}` : mode === 'mock' ? `${mockTitle} · ${i + 1}/${items.length}` : mode === 'review' ? `Review · ${i + 1}/${items.length}` : `Step ${step + 1}/6 · ${STEP_KEYS[step]}`;
  const chrome: Chrome = { label: stepLabel, progress: (i + (ok !== null || ex?.k === 'flash' ? 1 : 0)) / items.length, lives, onClose: () => setAskLeave(true) };

  useEffect(() => { if (s.sound) preloadSfx(); }, [s.sound]);

  const report = (correct: boolean, correctText: string, word?: number) => {
    playSfx(correct ? 'correct' : 'wrong', s.sound);
    setOk(correct);
    const py = cur.code === 'zh' ? pinyin(correctText) : '';
    setAnswer(py ? `${correctText}\n${py}` : correctText);
    setTally((t) => ({ xp: t.xp + (correct ? XP[ex.k] : 0), right: t.right + (correct ? 1 : 0), total: t.total + 1 }));
    if (!correct) {
      setLives((l) => l - 1);
      if (word !== undefined && mode !== 'skip') setMissedNow((m) => (m.includes(word) ? m : [...m, word]));
    } else if (mode === 'review' && word !== undefined) {
      const cur = s.missed[key] ?? [];
      set({ missed: { ...s.missed, [key]: cur.filter((x) => x !== word) } });
    }
  };

  // Leaving: keep the place in an unfinished lesson step so it resumes here next time.
  const leave = () => {
    if (mode === 'lesson' && !failed && i < items.length) {
      set({ resume: i > 0 ? { key, step, i, items } : null });
    }
    nav.back();
  };

  const restart = () => { set({ resume: null }); setSeed(seed + 1); setI(0); setLives(mode === 'skip' ? SKIP_LIVES : 5); setOk(null); setTally({ xp: 0, right: 0, total: 0 }); setMissedNow([]); setFailed(''); };

  const next = () => {
    if (ok === false && lives <= 0) { playSfx('fail', s.sound); setFailed(mode === 'skip' ? 'skip' : 'lives'); return; }
    if (i + 1 < items.length) { setI(i + 1); setOk(null); return; }
    const acc = tally.total ? Math.round((tally.right / tally.total) * 100) : 100;
    if (mode === 'lesson' && step === 5 && acc < PASS_PERCENT) { playSfx('fail', s.sound); setFailed('test'); return; }
    if (mode === 'skip') {
      // passed: open the lesson and move there
      const week = [...s.weekXp];
      week[(new Date().getDay() + 6) % 7] += tally.xp;
      let nextCourse = s.course;
      if (s.goal === 'exam' && hasExamMap(s.tl)) {
        const levels = examMap(s.tl, s.exam);
        const li = levels.findIndex((lv) => target >= lv.from && target <= lv.to);
        if (li >= 0) {
          const lv = levels[li];
          const ckKey = courseKey(s.tl, s.goal, s.exam);
          const prevCp = s.course[ckKey] ?? emptyCourse;
          nextCourse = {
            ...s.course,
            [ckKey]: { ...prevCp, placementBand: Math.max(prevCp.placementBand ?? 0, li + 1), placementLabel: lv.label },
          };
        }
      }
      set({ xp: s.xp + tally.xp, weekXp: week, unlocked: { ...s.unlocked, [ck]: Math.max(s.unlocked?.[ck] ?? 0, target) }, unit: { ...s.unit, [ck]: target }, course: nextCourse });
      nav.reset({ name: 'complete', xp: tally.xp, acc, step, mode });
      return;
    }
    // save results
    const week = [...s.weekXp];
    const d = (new Date().getDay() + 6) % 7;
    week[d] += tally.xp;
    const missed = { ...s.missed };
    if (missedNow.length) missed[key] = Array.from(new Set([...(missed[key] ?? []), ...missedNow]));
    const progress = { ...s.progress };
    if (mode === 'lesson') progress[key] = Math.max(progress[key] ?? 0, step + 1);
    // Finishing the last step completes the lesson: move the path to the next lesson, so "Continue" lands on it.
    const finishedLesson = mode === 'lesson' && step + 1 >= STEP_KEYS.length;
    const moveOn = finishedLesson && units && unitIdx + 1 < units.length ? { unit: { ...s.unit, [ck]: unitIdx + 1 } } : {};
    const mockDone = mockData ? { ...(s.mockDone ?? {}), [mockData.key]: Math.max(s.mockDone?.[mockData.key] ?? 0, acc) } : s.mockDone;
    set({ xp: s.xp + tally.xp, weekXp: week, missed, progress, mockDone, resume: mode === 'lesson' ? null : s.resume, ...moveOn });
    nav.reset({ name: 'complete', xp: tally.xp, acc, step, mode });
  };

  if (failed) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: ins.top + 30, paddingHorizontal: 22, alignItems: 'center' }}>
        <Mascot k={L.img.peek} width={240} />
        <Card style={{ padding: 20, marginTop: 10, alignSelf: 'stretch' }}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: C.text, textAlign: 'center' }}>{tr(failed === 'skip' ? 'skipFailed' : failed === 'lives' ? 'outOfLives' : 'failedTest', nl)}</Text>
        </Card>
        <View style={{ flex: 1 }} />
        <CTA label="Try again" icon="refresh" onPress={restart} style={{ alignSelf: 'stretch', marginBottom: ins.bottom + 16 }} />
      </View>
    );
  }

  const footer = (cta: React.ReactNode) => (
    <View style={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: Math.max(ins.bottom, 14) }}>
      <Feedback ok={ok} xp={ex ? XP[ex.k] : 0} answer={answer} />
      {cta}
    </View>
  );
  const p = { L, nl, chrome, ok, report, next, footer };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: ins.top, overflow: 'hidden' }} key={`${seed}-${i}`}>
      {ex.k === 'flash' && <Flash {...p} w={ex.w} />}
      {ex.k === 'word' && <WordQuiz {...p} w={ex.w} opts={ex.opts} />}
      {ex.k === 'match' && <MatchLesson {...p} />}
      {ex.k === 'listen' && <Listen {...p} a={ex.a} opts={ex.opts} />}
      {ex.k === 'exam' && <ExamQuestion {...p} e={ex.e} opts={ex.opts} />}
      {ex.k === 'dialogue' && <Dialogue {...p} opts={ex.opts} />}
      {ex.k === 'fill' && <FillBlank {...p} />}
      {ex.k === 'build' && <Builder {...p} b={ex.b} B={ex.B} />}
      {ex.k === 'speak' && <SpeakEx {...p} sp={ex.sp} />}
      {askLeave ? (
        <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(30,20,20,0.45)', justifyContent: 'center', padding: 24 }}>
          <Card style={{ padding: 22, alignSelf: 'stretch' }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: C.text, textAlign: 'center' }}>{nl === 'ko' ? '진짜 나갈까요?' : 'Are you sure you want to leave?'}</Text>
            <Text style={{ fontSize: 14, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 20 }}>
              {mode === 'lesson' ? (nl === 'ko' ? '지금 공부한 곳은 저장되어서 다음에 여기부터 이어서 할 수 있어요.' : 'Your place is saved, so you can continue from here next time.') : (nl === 'ko' ? '이 테스트는 저장되지 않아요.' : 'This test will not be saved.')}
            </Text>
          </Card>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
            <Pressable onPress={() => setAskLeave(false)} style={{ flex: 1, alignItems: 'center', paddingVertical: 16, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.line }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.text }}>{nl === 'ko' ? '아니요' : 'No'}</Text>
            </Pressable>
            <Pressable onPress={leave} style={{ flex: 1, alignItems: 'center', paddingVertical: 16, borderRadius: 16, backgroundColor: C.text }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.card }}>{nl === 'ko' ? '네' : 'Yes'}</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

type P = {
  L: Lang; nl: NL; chrome: Chrome; ok: boolean | null;
  report: (correct: boolean, correctText: string, word?: number) => void;
  next: () => void; footer: (cta: React.ReactNode) => React.ReactNode;
};

const Body = ({ children }: { children: React.ReactNode }) => (
  <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 12 }} showsVerticalScrollIndicator={false}>{children}</ScrollView>
);

function Tag({ text, soft }: { text: string; soft?: boolean }) {
  return (
    <View style={{ backgroundColor: soft ? '#FDEBDD' : '#F6776B', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 3 }}>
      <Text style={{ color: soft ? '#D9772E' : '#fff', fontSize: 11.5, fontWeight: '700' }}>{text}</Text>
    </View>
  );
}

/* 1 · flashcard intro */
function Flash({ L, nl, chrome, w, next, footer }: P & { w: number }) {
  const W = L.words[w];
  useEffect(() => { say(wordSpeech(L.code, W.t, W.r), L.tts); }, [W.t, W.r, L.code, L.tts]);
  return (
    <>
      <TopBar {...chrome} />
      <Body>
        <View style={{ alignItems: 'center', marginTop: 10 }}><Mascot k={L.img.peek} width={230} /></View>
        <Card style={{ marginHorizontal: 18, marginTop: -6, padding: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Tag text={tr('newWord', nl).toUpperCase()} /><Tag soft text={`0${w + 1}`} /></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
            <Text style={{ fontSize: 40, fontWeight: '800', color: C.text, flexShrink: 1 }}>{W.t}</Text>
            <Pressable onPress={() => say(wordSpeech(L.code, W.t, W.r), L.tts)} style={{ marginLeft: 10 }}><Ionicons name="volume-medium" size={28} color={C.sub} /></Pressable>
          </View>
          {W.r ? <Text style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>/{W.r}/</Text> : null}
          <Text style={{ fontSize: 22, fontWeight: '600', color: C.coralText, marginTop: 14 }}>{W.m[nl]} <Text style={{ fontSize: 15, color: C.sub, fontWeight: '400' }}>({W.pos[nl]})</Text></Text>
          <Text style={{ fontSize: 12.5, color: C.muted, marginTop: 10 }}>{tr('flashHint', nl)}</Text>
        </Card>
      </Body>
      {footer(<CTA label="Continue" onPress={next} />)}
    </>
  );
}

/* translate the word */
function WordQuiz({ L, nl, chrome, w, opts, ok, report, next, footer }: P & { w: number; opts: number[] }) {
  const W = L.words[w];
  const [picked, setPicked] = useState<number | null>(null);
  const displayOpts = useMemo(
    () => (hasFixedOption(opts.map((o) => L.words[o].m)) ? [...opts].sort((x, y) => x - y) : opts),
    [opts, L.words],
  );
  // In a letters lesson the reading is the answer, so it shows only once the learner has picked.
  const safeR = safeQuizHint(W.r, L.code, opts.map((o) => L.words[o].m[nl]), true);
  const showR = !!safeR && (!L.kana || ok !== null);
  return (
    <>
      <TopBar {...chrome} />
      <Body>
        <View style={{ alignItems: 'center', marginTop: 10 }}><Mascot k={L.img.peek} width={210} /></View>
        <Card style={{ marginHorizontal: 18, marginTop: -6, padding: 18 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Tag text={L.kana ? 'READ THE LETTER' : 'TRANSLATE THE WORD'} /><Tag soft text={L.stepSub ? `${L.stepSub[0]}` : `0${w + 1}`} /></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
            <Text style={{ fontSize: L.kana ? 52 : 36, fontWeight: '800', color: C.text, flexShrink: 1 }}>{W.t}{showR && !L.kana ? ` (${safeR})` : ''}</Text>
            {L.kana && ok === null ? null : <Pressable onPress={() => say(wordSpeech(L.code, W.t, W.r), L.tts)} style={{ marginLeft: 10 }}><Ionicons name="volume-medium" size={26} color={C.sub} /></Pressable>}
          </View>
          <Text style={{ fontSize: 15, color: C.sub, marginTop: 4 }}>{showR ? `/${safeR}/` : ''}{ok !== null ? ` · ${W.m[nl]} (${W.pos[nl]})` : ''}</Text>
        </Card>
        <View style={{ paddingHorizontal: 18, marginTop: 16 }}>
          {displayOpts.map((o, k) => (
            <Option key={o} n={k + 1} title={L.words[o].m[nl]}
              state={picked === null ? 'idle' : o === w ? 'correct' : picked === o ? 'wrong' : 'dim'}
              onPress={() => { if (picked !== null) return; setPicked(o); report(o === w, W.m[nl], w); }} />
          ))}
        </View>
      </Body>
      {footer(<CTA label="Continue" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* match the meanings (your language) with the target-language words */
function MatchLesson({ L, nl, chrome, ok, report, next, footer }: P) {
  const { s } = useStore();
  const n = Math.min(6, L.words.length);
  const [left] = useState(() => shuffle(Array.from({ length: n }, (_, i) => i)));
  const [right] = useState(() => shuffle(Array.from({ length: n }, (_, i) => i)));
  const { leftSel, rightSel, matched, shakeX, pickLeft, pickRight, isLeftBad, isRightBad } = useMatchPairs({
    total: n,
    locked: ok !== null,
    onCorrect: () => playSfx('correct', s.sound),
    onWrong: () => playSfx('wrong', s.sound),
    onAllMatched: (mistakes) => report(mistakes <= 1, L.words.slice(0, n).map((x) => x.t).join(' ')),
  });
  const cell = (done: boolean, on: boolean, wrong: boolean) => ({
    borderRadius: 14, borderWidth: 1.5, paddingHorizontal: 10, paddingVertical: 8, marginBottom: 10, height: 76, overflow: 'hidden' as const, justifyContent: 'center' as const,
    borderColor: done ? C.greenLine : wrong ? '#DC2626' : on ? '#F6AFA3' : C.line,
    backgroundColor: done ? C.greenBg : wrong ? '#FFF1EF' : on ? '#FCDCD5' : '#fff',
    opacity: done ? 0.6 : 1,
  });
  return (
    <>
      <TopBar {...chrome} />
      <Body>
        <Text style={{ textAlign: 'center', fontSize: 15, color: C.text, marginTop: 14, marginBottom: 12 }}>
          {nl === 'ko'
            ? `뜻과 ${L.code === 'ja' ? '일본어' : L.code === 'id' ? '인도네시아어' : L.code === 'tr' ? '튀르키예어' : '중국어'} 단어를 짝지어 보세요`
            : `Match each meaning with its ${L.code === 'ja' ? 'Japanese' : L.code === 'id' ? 'Indonesian' : L.code === 'tr' ? 'Turkish' : 'Chinese'} word`}
        </Text>
        <View style={{ flexDirection: 'row', paddingHorizontal: 18 }}>
          <View style={{ flex: 1, marginRight: 6 }}>
            {left.map((w) => {
              const done = matched.includes(w);
              const bad = isLeftBad(w);
              return (
                <Animated.View key={`m${w}`} style={{ transform: [{ translateX: bad ? shakeX : 0 }] }}>
                  <Pressable disabled={done || ok !== null} onPress={() => pickLeft(w)} style={cell(done, leftSel === w, bad)}>
                    <Text selectable={false} numberOfLines={2} style={{ fontSize: 15, fontWeight: '600', color: C.text, textAlign: 'center' }}>{L.words[w].m[nl]}</Text>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
          <View style={{ flex: 1, marginLeft: 6 }}>
            {right.map((w) => {
              const done = matched.includes(w);
              const bad = isRightBad(w);
              const wr = safeQuizHint(L.words[w].r, L.code, L.words.slice(0, n).map((x) => x.m[nl]), true);
              return (
                <Animated.View key={`c${w}`} style={{ transform: [{ translateX: bad ? shakeX : 0 }] }}>
                  <Pressable disabled={done || ok !== null} onPress={() => { if (!done && ok === null) say(wordSpeech(L.code, L.words[w].t, L.words[w].r), L.tts); pickRight(w); }} style={cell(done, rightSel === w, bad)}>
                    <Text selectable={false} numberOfLines={2} style={{ fontSize: 20, fontWeight: '800', color: C.text, textAlign: 'center' }}>{L.words[w].t}</Text>
                    {wr ? <Text selectable={false} numberOfLines={1} style={{ fontSize: 12, color: C.sub, textAlign: 'center', marginTop: 2 }}>{wr}</Text> : null}
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </Body>
      {footer(<CTA label="Continue" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* listening quiz */
function Listen({ L, nl, chrome, a, opts, ok, report, next, footer }: P & { a: number; opts: number[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const displayOpts = useMemo(
    () => (hasFixedOption(opts.map((o) => L.listen[o])) ? [...opts].sort((x, y) => x - y) : opts),
    [opts, L.listen],
  );
  const play = () => { say(L.listen[a].t, L.tts); setPlaying(true); setTimeout(() => setPlaying(false), 2200); };
  return (
    <>
      <Body>
        <MascotHeader {...chrome} img={L.img.listen} />
        <View style={{ alignItems: 'center', marginTop: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Wave active={playing} /><BigRound icon="play" onPress={play} active={playing} /><Wave active={playing} flip />
          </View>
          <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 15, letterSpacing: 0.5 }}>TAP TO LISTEN</Text>
          <Text style={{ color: C.text, fontSize: 15.5, marginTop: 8 }}>Listen and choose the correct answer:</Text>
        </View>
        <Card style={{ marginHorizontal: 18, marginTop: 10, padding: 12, flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="play-circle" size={26} color={C.coral} />
          <Text style={{ marginLeft: 10, fontSize: 15, color: C.text, flex: 1 }}>{tr('tapListenHint', nl)}</Text>
        </Card>
        <View style={{ paddingHorizontal: 18, marginTop: 12 }}>
          {displayOpts.map((o, k) => {
            const ph = L.listen[o];
            return (
              <Option key={o} n={k + 1} title={ph.t} sub={picked === null ? (L.kana ? undefined : ph.r) : `${ph.r ? ph.r + ' · ' : ''}${ph.m[nl]}`}
                state={picked === null ? 'idle' : o === a ? 'correct' : picked === o ? 'wrong' : 'dim'}
                right={<SpeakerBtn onPress={() => say(ph.t, L.tts)} />}
                onPress={() => { if (picked !== null) return; setPicked(o); report(o === a, L.listen[a].t); }} />
            );
          })}
        </View>
      </Body>
      {footer(<CTA label="Continue" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* café scene with speech bubble (shared by dialogue + fill) */
function Scene({ L, nl }: { L: Lang; nl: NL }) {
  return (
    <View style={{ marginHorizontal: 18, marginTop: 12, borderRadius: 20, overflow: 'hidden', ...shadow }}>
      {L.img.cafe ? <Img k={L.img.cafe} width="100%" /> : (
        <LinearGradient colors={['#FBE1D3', '#F6C9B5']} style={{ height: 190, alignItems: 'flex-end', justifyContent: 'flex-end', paddingRight: '6%' }}>
          {/* the cut-out picture ends at its waist: sit it on the bottom edge and fade that edge out */}
          <Img k={L.img.listen} width={Math.round(170 * IMG[L.img.listen].ar)} />
          <LinearGradient colors={['rgba(246,201,181,0)', '#F6C9B5']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 46 }} />
        </LinearGradient>
      )}
      <View style={{ position: 'absolute', left: '4%', top: '10%', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, minWidth: '38%', maxWidth: '70%', ...shadow }}>
        <Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{L.bubble.t}</Text>
        {(L.code === 'zh' || L.code === 'ja') && L.bubble.r ? <Text style={{ fontSize: 12.5, color: C.coralText }}>{L.bubble.r}</Text> : null}
        <Text style={{ fontSize: 12.5, color: C.sub }}>({L.bubble.m[nl]})</Text>
      </View>
    </View>
  );
}

/* situation dialogue */
function Dialogue({ L, nl, chrome, opts, ok, report, next, footer }: P & { opts: number[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const displayOpts = useMemo(
    () => (hasFixedOption(opts.map((o) => (L.kana ? L.words[o].t : L.words[o].m))) ? [...opts].sort((x, y) => x - y) : opts),
    [opts, L.kana, L.words],
  );
  return (
    <>
      <TopBar {...chrome} />
      <Body>
        <Scene L={L} nl={nl} />
        <Text style={{ marginHorizontal: 18, marginTop: 14, color: C.sub, fontSize: 13 }}>{tr('tapLines', nl)}</Text>
        <View style={{ paddingHorizontal: 18, marginTop: 8 }}>
          {L.dialogue.map((d, k) => (
            <Pressable key={k} onPress={() => say(d.t, L.tts)} style={{ alignSelf: d.who === 'you' ? 'flex-end' : 'flex-start', maxWidth: '86%', marginBottom: 8 }}>
              <View style={{ backgroundColor: d.who === 'you' ? '#FDE2DC' : '#fff', borderRadius: 16, padding: 11, borderWidth: 1, borderColor: d.who === 'you' ? '#F7C1B7' : C.line, flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="play-circle" size={22} color={C.coral} style={{ marginRight: 8 }} />
                <View style={{ flexShrink: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: C.text }}>{d.t}</Text>
                  <Text style={{ fontSize: 12, color: C.sub, marginTop: 1 }}>{d.r ? `${d.r} · ` : ''}{d.m[nl]}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
        <Text style={{ marginHorizontal: 18, marginTop: 8, marginBottom: 10, fontSize: 16, fontWeight: '600', color: C.text }}>{L.q ? L.q[nl] : tr('whatOrder', nl)}</Text>
        <View style={{ paddingHorizontal: 18 }}>
          {displayOpts.map((o, k) => (
            <Option key={o} n={k + 1}
              title={L.kana ? L.words[o].t : L.words[o].m[nl]}
              sub={picked === null ? undefined : L.kana ? L.words[o].m[nl] : (L.code === 'zh' || L.code === 'ja') && L.words[o].r ? `${L.words[o].t} · ${L.words[o].r}` : L.words[o].t}
              state={picked === null ? 'idle' : o === 0 ? 'correct' : picked === o ? 'wrong' : 'dim'}
              onPress={() => { if (picked !== null) return; setPicked(o); report(o === 0, L.words[0].m[nl]); }} />
          ))}
        </View>
      </Body>
      {footer(<CTA label="Continue" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* a question in the style of the real exam (JLPT): blank, closest meaning, kanji reading */
function ExamQuestion({ L, nl, chrome, e, opts, ok, report, next, footer }: P & { e: number; opts: number[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const q = L.exam![e], hide = q.kind === 'reading' && picked === null;
  const displayOpts = useMemo(
    () => (hasFixedOption(q.opts) ? q.opts.map((_, idx) => idx) : opts),
    [q, opts],
  );
  return (
    <>
      <Body>
        <MascotHeader {...chrome} img={L.img.peek} />
        <Text style={{ textAlign: 'center', marginTop: 14, fontSize: 15, color: C.text }}>{EXAM_ASK[q.kind][nl]}</Text>
        <Card style={{ marginHorizontal: 18, marginTop: 10, marginBottom: 14, padding: 18, alignItems: 'center' }}>
          <Text style={{ fontSize: q.t.length > 8 ? 21 : 32, fontWeight: '700', color: C.text, textAlign: 'center' }}>{q.t}</Text>
          {hide ? null : <Text style={{ fontSize: 14, color: C.sub, marginTop: 4, textAlign: 'center' }}>{q.r}</Text>}
          {picked !== null ? <Text style={{ fontSize: 14, color: C.sub, marginTop: 6, textAlign: 'center' }}>{q.m[nl]}</Text> : null}
        </Card>
        <View style={{ paddingHorizontal: 18 }}>
          {displayOpts.map((o, k) => (
            <Option key={o} n={k + 1} title={q.opts[o].t} sub={q.opts[o].r} state={picked === null ? 'idle' : o === 0 ? 'correct' : picked === o ? 'wrong' : 'dim'}
              onPress={() => { if (picked !== null) return; setPicked(o); report(o === 0, q.opts[0].t); }} />
          ))}
        </View>
      </Body>
      {footer(<CTA label="Continue" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* complete the sentence (blanks) */
function FillBlank({ L, nl, chrome, ok, report, next, footer }: P) {
  const f = L.fill;
  const chips = useMemo(() => shuffle([...f.ans, ...f.distract]), [f]);
  const [sel, setSel] = useState<string[]>([]);
  const nBlank = f.tpl.filter((x) => x === null).length;
  const full = sel.length === nBlank;
  const sentence = (vals: string[]) => { let b = 0; return f.tpl.map((x) => (x === null ? vals[b++] ?? '' : x)).join(L.code === 'zh' || L.code === 'ja' ? '' : ' ').replace(' ,', ',').replace(' .', '.'); };
  const check = () => report(sel.every((v, k) => v === f.ans[k]), sentence(f.ans));

  // Lay the template out as rows (" · " starts a new one). A blank sits right against the letters
  // next to it, so "[zh]ī 知" reads as one word; spaces in the template become gaps.
  type Piece = { text: string } | { blank: number };
  const rows: Piece[][] = [[]];
  let nb = 0;
  for (const x of f.tpl) {
    if (x === null) { rows[rows.length - 1].push({ blank: nb++ }); continue; }
    x.split(/\s*·\s*/).forEach((part, k) => {
      if (k > 0) rows.push([]);
      if (part) rows[rows.length - 1].push({ text: part });
    });
  }
  const live = rows.filter((r) => r.length);
  // Chinese: read only the characters (the pinyin letters in the template are what is being asked, and a voice garbles them).
  const zh = L.code === 'zh';
  const hanOf = (s: string) => (s.match(/[\u4e00-\u9fff]/g) ?? []).join('');
  const rowHan = live.map((row) => hanOf(row.map((pc) => ('text' in pc ? pc.text : '')).join('')));
  const allHan = rowHan.filter(Boolean).join('，');
  const nextBlank = sel.length; // the blank the next chip goes into
  return (
    <>
      <TopBar {...chrome} />
      <Body>
        <Scene L={L} nl={nl} />
        <Text style={{ marginHorizontal: 18, marginTop: 16, fontSize: 16.5, fontWeight: '700', color: C.text }}>{L.fillQ ? L.fillQ[nl] : tr('completeOrder', nl)}</Text>
        <Pressable onPress={() => say(zh && allHan ? allHan : sentence(f.ans), L.tts)} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 18, marginTop: 6 }}>
          <Ionicons name="volume-high" size={18} color={C.coral} />
          <Text style={{ marginLeft: 6, fontSize: 14, color: C.sub }}>{zh && allHan ? (nl === 'ko' ? '각 줄의 🔊를 눌러 단어를 듣고, 들린 소리에 맞는 조각을 빈칸에 골라요' : 'Tap 🔊 on each line to hear the word, then pick the piece that fits the blank') : nl === 'ko' ? '소리를 듣고 빈칸에 알맞은 조각을 골라요' : 'Listen, then tap the piece that fits each blank'}</Text>
        </Pressable>
        <View style={{ paddingHorizontal: 18, marginTop: 12 }}>
          {live.map((row, r) => (
            <Card key={r} style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, marginBottom: 8 }}>
              {row.map((pc, k) => {
                if ('text' in pc) {
                  const t = pc.text;
                  // Rows with a blank ask how it is read, so their Chinese shows no pinyin: it would give the answer away.
                  const py = L.code === 'ja' && !L.kana ? romajiOf(t) : L.code === 'zh' && !row.some((x) => 'blank' in x) && !/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(t) ? pinyin(t) : '';
                  return (
                    <View key={k} style={{ marginLeft: /^\s/.test(t) ? 8 : 0, marginRight: /\s$/.test(t) ? 8 : 0, alignItems: 'center' }}>
                      {py ? <Text style={{ fontSize: 11.5, color: C.sub }}>{py}</Text> : null}
                      <Text style={{ fontSize: 22, color: C.text, fontWeight: '600' }}>{t.trim()}</Text>
                    </View>
                  );
                }
                const v = sel[pc.blank];
                const active = ok === null && pc.blank === nextBlank;
                return (
                  <Pressable key={k} onPress={() => ok === null && v && setSel(sel.slice(0, pc.blank))}
                    style={{ minWidth: 48, height: 40, paddingHorizontal: 8, marginHorizontal: 2, borderRadius: 10, alignItems: 'center', justifyContent: 'center',
                      borderWidth: 2, borderStyle: v ? 'solid' : 'dashed', borderColor: v ? '#F7C1B7' : active ? C.coral : '#D9CBC6', backgroundColor: v ? '#FDE2DC' : active ? '#FFF5F2' : '#fff' }}>
                    <Text style={{ fontSize: 20, color: v ? C.coralText : C.muted, fontWeight: '700' }}>{v ?? '?'}</Text>
                  </Pressable>
                );
              })}
              {zh && rowHan[r] ? (
                <Pressable onPress={() => say(rowHan[r], L.tts)} hitSlop={10} style={{ marginLeft: 'auto', padding: 4 }}>
                  <Ionicons name="volume-high" size={24} color={C.coral} />
                </Pressable>
              ) : null}
            </Card>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 18, marginTop: 6 }}>
          {chips.map((c, k) => {
            // a chip can be used as many times as it appears among the chips
            const left = chips.filter((x) => x === c).length - sel.filter((x) => x === c).length;
            return <Block key={k} text={c} sub={L.kana ? undefined : under(L.code, c)} big used={left <= 0} onPress={() => ok === null && !full && left > 0 && setSel([...sel, c])} />;
          })}
        </View>
      </Body>
      {footer(<CTA label="Check / Continue" arrow={false} disabled={!full} onPress={ok === null ? check : next} />)}
    </>
  );
}

/* sentence builder */
function Builder({ L, nl, chrome, b, B: given, ok, report, next, footer }: P & { b: number; B?: Build }) {
  const B = given ?? L.builds[b];
  const pool = useMemo(() => shuffle([...B.answer, ...B.extras].map((t, id) => ({ t, id }))), [B]);
  const [sel, setSel] = useState<number[]>([]);
  const join = (ts: string[]) => ts.join(L.code === 'zh' || L.code === 'ja' ? '' : ' ');
  const read = (t: string) => (L.kana ? undefined : under(L.code, t));
  const check = () => report(join(sel.map((id) => pool.find((x) => x.id === id)!.t)) === join(B.answer), join(B.answer));
  return (
    <>
      <Body>
        <MascotHeader {...chrome} img={L.img.peek} />
        <Text style={{ textAlign: 'center', marginTop: 14, fontSize: 15.5, color: C.text }}>{L.buildQ && !B.auto ? L.buildQ[nl] : tr('translate', nl)}</Text>
        <Text style={{ textAlign: 'center', marginTop: 4, fontSize: 22, fontWeight: '800', color: C.text, paddingHorizontal: 18 }}>&quot;{(B.prompt as G)[nl]}&quot;</Text>
        <Card style={{ marginHorizontal: 18, marginTop: 12, padding: 12, minHeight: 74, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start' }}>
          {sel.map((id) => <Block key={id} text={pool.find((x) => x.id === id)!.t} sub={read(pool.find((x) => x.id === id)!.t)} onPress={() => ok === null && setSel(sel.filter((x) => x !== id))} />)}
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 18, marginTop: 16 }}>
          {pool.map((x) => <Block key={x.id} text={x.t} sub={read(x.t)} filled={sel.includes(x.id)} onPress={() => ok === null && !sel.includes(x.id) && setSel([...sel, x.id])} />)}
        </View>
      </Body>
      {footer(<CTA label="Check / Continue" arrow={false} disabled={!sel.length} onPress={ok === null ? check : next} />)}
    </>
  );
}

/* listen & speak (AI pronunciation) */
function SpeakEx({ L, nl, chrome, sp, ok, report, next, footer }: P & { sp: number }) {
  const S = L.speaks[sp];
  const full = S.tokens.join(S.sep);
  const [rec, setRec] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const tap = () => {
    if (rec) return;
    setRec(true);
    setTimeout(() => {
      // Demo scoring. Swap in real speech recognition (e.g. expo-speech-recognition in a dev build).
      const sc = 86 + Math.floor(Math.random() * 13);
      setRec(false); setScore(sc); report(true, full);
    }, 2400);
  };
  return (
    <>
      <Body>
        <MascotHeader {...chrome} img={L.img.speak} coral />
        <Text style={{ textAlign: 'center', marginTop: 14, fontSize: 15.5, color: C.text }}>Listen first, then speak:</Text>
        <Card style={{ marginHorizontal: 18, marginTop: 10, padding: 12, flexDirection: 'row', alignItems: 'center' }}>
          <Pressable onPress={() => say(full, L.tts)}><Ionicons name="play-circle" size={34} color={C.coral} /></Pressable>
          <View style={{ marginLeft: 10, flex: 1 }}>
            <Text style={{ fontSize: 17, fontWeight: '700', color: C.text }}>{full}</Text>
            <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{S.r ? `${S.r} · ` : ''}{S.m[nl]}</Text>
          </View>
        </Card>
        <Card style={{ marginHorizontal: 18, marginTop: 12, paddingVertical: 12, alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Wave active={rec} /><BigRound icon="mic" onPress={tap} active={rec} /><Wave active={rec} flip />
          </View>
          <Text style={{ color: C.coralText, fontWeight: '600', fontSize: 15 }}>{rec ? tr('listening', nl) : 'TAP TO SPEAK'}</Text>
        </Card>
        <Text style={{ textAlign: 'center', marginTop: 10, fontSize: 13, color: C.sub }}>🔔 {tr('tapSpeakHint', nl)}</Text>
        {score !== null ? (
          <Card style={{ marginHorizontal: 18, marginTop: 12, padding: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: C.text }}>✨ Pronunciation: {score}%</Text>
              <Text style={{ fontSize: 16, fontWeight: '600', color: C.green }}>{score >= 95 ? 'Excellent!' : score >= 90 ? 'Great!' : 'Good!'}</Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
              {S.tokens.map((t, k) => (
                <View key={k} style={{ backgroundColor: score < 90 && k === S.tokens.length - 1 ? '#FFEBD6' : '#FDF0EA', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 5, marginRight: 6, marginBottom: 6 }}>
                  <Text style={{ fontSize: 15.5, color: C.text }}>{t}</Text>
                </View>
              ))}
            </View>
            <Text style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{tr('speakDemo', nl)}</Text>
          </Card>
        ) : null}
      </Body>
      {footer(<CTA label="Next Step" disabled={ok === null} onPress={next} />)}
    </>
  );
}

/* ---------- Lesson complete ---------- */
export function CompleteScreen({ xp, acc, step, mode }: { xp: number; acc: number; step: number; mode: Mode }) {
  const { s, set } = useStore();
  const { sub, isAdmin, plan } = useSubscription();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { height } = useScreenSize();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const { L, units, u, ck } = useCourse();
  const nextUnit = units && u + 1 < units.length ? units[u + 1] : null;
  useEffect(() => { playSfx(acc === 100 ? 'perfect' : 'complete', s.sound); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const words = step === 0 ? L.words : L.words.slice(0, 3);
  const stats: { v: string; l: string; i: keyof typeof Ionicons.glyphMap; c: string }[] = [
    { v: `+${xp}`, l: 'XP earned', i: 'flash', c: C.orange },
    { v: `${acc}%`, l: 'Accuracy', i: 'disc', c: '#F0546A' },
    { v: `${s.streak}`, l: 'Day streak', i: 'flame', c: '#F0546A' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <FullMascot k={L.img.done} maxH={height * 0.36} />
      <Text style={{ fontSize: 25, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: -22, paddingHorizontal: 12 }}>
        {mode === 'skip' ? 'Test passed!' : mode === 'mock' ? 'Mock test done!' : 'Lesson complete!'}{L.done ? ` ${L.done}` : ''}
      </Text>
      <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 2, marginBottom: 12 }}>{tr(mode === 'skip' ? 'skipPassed' : 'amazing', nl)}</Text>
      <View style={{ flexDirection: 'row', paddingHorizontal: 14 }}>
        {stats.map((x) => (
          <Card key={x.l} style={{ flex: 1, marginHorizontal: 4, paddingVertical: 10, paddingHorizontal: 12 }}>
            <Ionicons name={x.i} size={18} color={x.c} />
            <Text style={{ fontSize: 21, fontWeight: '800', color: C.text, marginTop: 2 }}>{x.v}</Text>
            <Text style={{ fontSize: 12, color: C.sub }}>{x.l}</Text>
          </Card>
        ))}
      </View>
      {/* shrinks to fit the screen; the word list scrolls inside it when long */}
      <Card style={{ marginHorizontal: 18, marginTop: 12, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6, flexShrink: 1, minHeight: 0 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 4 }}>{tr('wordsLearned', nl)}</Text>
        <ScrollView style={{ flexGrow: 0 }}>
          {words.map((w) => (
            <View key={w.t} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: '700', color: C.text }}>{w.t}</Text>
                <Text style={{ fontSize: 13, color: C.sub }}>{(L.code === 'zh' || L.code === 'ja') && w.r ? `${w.r} · ` : ''}{w.m[nl]}</Text>
              </View>
              <SpeakerBtn onPress={() => say(w.t, L.tts)} size={32} />
            </View>
          ))}
        </ScrollView>
      </Card>
      <View style={{ flex: 1 }} />
      <View style={{ paddingHorizontal: 18, paddingBottom: Math.max(ins.bottom, 14), paddingTop: 8, gap: 10 }}>
        {mode === 'lesson' && step < 5 ? (
          <>
            <CTA label={ko ? `다음 단계 · ${STEP_NAMES[step + 1]}` : `Next step · ${STEP_NAMES[step + 1]}`} onPress={() => nav.reset({ name: 'lesson', step: step + 1 })} />
            <Pressable onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} style={{ alignItems: 'center', paddingVertical: 8 }}>
              <Text style={{ color: C.coralText, fontSize: 15, fontWeight: '700' }}>{ko ? '홈으로' : 'Back to Home'}</Text>
            </Pressable>
          </>
        ) : mode === 'lesson' ? (
          <>
            {nextUnit ? (
              canAccessNode(sub, (u + 1) % 6, s.goal === 'exam' ? 'exam' : 'general', isAdmin, Math.floor((u + 1) / 6)) ? (
                <CTA label={ko ? `다음 레슨 · ${nextUnit.title[nl]}` : `Next lesson · ${nextUnit.title[nl]}`} onPress={() => { set({ unit: { ...s.unit, [ck]: u + 1 } }); nav.reset({ name: 'lesson', step: 0 }); }} />
              ) : (
                <CTA label={ko ? '👑 업그레이드하고 다음 레슨 계속하기' : '👑 Upgrade to unlock next lesson'} icon="sparkles" onPress={() => nav.push({ name: 'pricing', reason: 'next_lesson', recommended: plan === 'free' ? 'pro' : 'plus' })} />
              )
            ) : null}
            <CTA label={ko ? '홈으로' : 'Back to Home'} arrow={false} onPress={() => nav.reset({ name: 'tabs', tab: 'learn' })} />
          </>
        ) : (
          <CTA label="Continue" arrow={false} onPress={() => nav.reset(mode === 'skip' ? { name: 'tabs' } : { name: 'tabs', tab: mode === 'mock' ? 'tryout' : 'review' })} />
        )}
      </View>
    </View>
  );
}
