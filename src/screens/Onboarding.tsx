import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { G, LANGS, LANG_ORDER, Lang, NL, targetsFor } from '../content';
import { ExamArt, Flag, SpeakArt, Stage, Bubble } from '../art';
import { CutePanda } from '../components/CutePanda';
import { tr } from '../i18n';
import { IMG, ImgKey } from '../images';
import { useNav } from '../nav';
import { Level, State, useCourseProgress, useStore } from '../store';
import { C } from '../theme';
import { Answer, BAND_LABEL, bandLabel, maxBand, nextStep, sessionBank, startWeekFor } from '../placement';
import { BigRound, Card, ExamChip, FlatCTA, FullMascot, Mascot, Option, Progress, RoundIcon, Screen, Tap, say, st, stopAllSpeech } from '../ui';
import { EXAM_TRACK, ExamTL, hasExamMap } from '../daily';

function Footer({ children }: { children: React.ReactNode }) {
  const ins = useSafeAreaInsets();
  return <View style={{ paddingHorizontal: 22, paddingTop: 10, paddingBottom: Math.max(ins.bottom, 16) }}>{children}</View>;
}

function Header({ title, sub, onBack }: { title: string; sub: string; onBack?: () => void }) {
  return (
    <View style={{ paddingTop: 18, paddingHorizontal: 22, marginBottom: 16 }}>
      {onBack ? <View style={{ position: 'absolute', left: 14, top: 14, zIndex: 2 }}><RoundIcon name="chevron-back" size={34} color={C.coral} onPress={onBack} /></View> : null}
      <Text style={[st.h1, onBack ? { paddingHorizontal: 34, fontSize: 22 } : null]}>{title}</Text>
      <Text style={st.h1sub}>{sub}</Text>
    </View>
  );
}

const sel = (on: boolean) => (on ? { borderColor: C.coral, borderWidth: 2.5 } : { borderColor: 'transparent', borderWidth: 2.5 });

/* ---------- 0. Which language do you speak? ---------- */
export function NativeScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const [nl, setNl] = useState<NL>(s.nl ?? 'en');
  const [name, setName] = useState(s.name === 'Kris' ? '' : s.name);
  const opts: { code: NL; flag: ImgKey; title: string; sub: string }[] = [
    { code: 'en', flag: 'flag_us', title: 'English', sub: 'I speak English' },
    { code: 'ko', flag: 'flag_kr', title: '한국어', sub: 'Korean · 한국어를 해요' },
  ];
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} keyboardShouldPersistTaps="handled">
        <Header title="Welcome to Momoring!" sub={tr('speakTitle', nl)} />
        <Card style={{ marginHorizontal: 22, marginTop: 52 }}>
          <Stage height={120} pop={40}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' }}>
              {LANG_ORDER.map((c, i) => (
                <Mascot key={c} k={LANGS[c].img.peek} width={i === 2 ? 100 : 74} style={{ marginHorizontal: -8, zIndex: i === 2 ? 2 : 1 }} />
              ))}
            </View>
            <Bubble text="Hello!" style={{ left: 10, top: 6 }} />
            <Bubble text="안녕하세요!" style={{ right: 10, top: 6 }} />
          </Stage>
        </Card>
        <View style={{ paddingHorizontal: 22, marginTop: 18 }}>
          {opts.map((o) => (
            <Tap key={o.code} onPress={() => setNl(o.code)} style={{ marginBottom: 12 }}>
              <View style={[st.card, sel(nl === o.code), { flexDirection: 'row', alignItems: 'center', padding: 16 }]}>
                <View style={{ marginRight: 14 }}><Flag k={o.flag} h={26} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{o.title}</Text>
                  <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 2 }}>{o.sub}</Text>
                </View>
                <Ionicons name={nl === o.code ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={nl === o.code ? C.coral : C.muted} />
              </View>
            </Tap>
          ))}
          <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, marginTop: 8, marginBottom: 8 }}>{tr('nameLabel', nl)}</Text>
          <TextInput value={name} onChangeText={setName} placeholder={tr('namePh', nl)} placeholderTextColor={C.muted}
            style={[st.card, { paddingHorizontal: 16, height: 50, fontSize: 16, color: C.text }]} />
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" onPress={() => { set({ nl, name: name.trim() }); nav.push({ name: 'language' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 1. Choose Your Language ---------- */
export function LanguageScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const list = targetsFor(nl);
  const [tl, setTl] = useState(s.tl && list.includes(s.tl) ? s.tl : null);
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title="Choose Your Language" sub={tr('chooseLangSub', nl)} onBack={nav.back} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 22 }}>
          {list.map((c) => {
            const L = LANGS[c];
            return (
              <Tap key={c} onPress={() => setTl(c)} style={{ width: '47%', marginTop: 58, marginBottom: 4 }}>
                <View style={[st.card, sel(tl === c)]}>
                  <Stage height={92} pop={58} tint={L.tint}>
                    <Mascot k={L.img.peek} width={148 * IMG[L.img.peek].ar} />
                  </Stage>
                  <View style={{ paddingHorizontal: 12, paddingVertical: 11 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}><Flag k={L.img.flag} h={15} /><Text style={{ fontSize: 17, fontWeight: '700', color: C.text, marginLeft: 7 }}>{L.country}</Text></View>
                    <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 3 }}>{L.sub}</Text>
                  </View>
                </View>
              </Tap>
            );
          })}
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!tl} onPress={() => { set({ tl, exam: null }); nav.push({ name: 'goal' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 2. Choose Your Goal ---------- */
/** Levels shown next to the exam's name on the Exam Prep card. */
const EXAM_RANGE: Record<string, G> = { HSK: { ko: '1–9급', en: '1–9' }, JLPT: { ko: 'N5–N1', en: 'N5–N1' } };
export function GoalScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const L = LANGS[s.tl ?? 'zh'];
  const [goal, setGoal] = useState(s.goal);
  const pick = (g: 'speak' | 'exam') => setGoal(g);
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title="Choose Your Goal" sub={tr('goalSub', nl)} onBack={nav.back} />
        <View style={{ paddingHorizontal: 22 }}>
          <Tap onPress={() => pick('speak')} style={{ marginTop: 46, marginBottom: 4 }}>
            <View style={[st.card, sel(goal === 'speak')]}>
              <SpeakArt L={L} nl={nl} />
              <View style={{ padding: 14 }}>
                <Text style={s2.goalT}>Speak with Locals</Text>
                <Text style={s2.goalS}>{tr('speakLocals', nl)}</Text>
              </View>
            </View>
          </Tap>
          <Tap onPress={() => pick('exam')} style={{ marginTop: 56 }}>
            <View style={[st.card, sel(goal === 'exam')]}>
              <ExamArt L={L} />
              <View style={{ padding: 14 }}>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Text style={[s2.goalT, { marginRight: 8 }]}>Exam Prep{tr('examPrep', nl)}</Text>
                  <View pointerEvents="none" style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: -6 }}>{L.exams.map((x) => <ExamChip key={x.label} label={`${x.label}${EXAM_RANGE[x.label] ? ` · ${EXAM_RANGE[x.label][nl]}` : ''}`} color={x.color} active />)}</View>
                </View>
                <Text style={s2.goalS}>{nl === 'ko' ? '시험 종류를 골라요' : 'Choose your exam'}</Text>
              </View>
            </View>
          </Tap>
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!goal} onPress={() => { set({ goal, exam: goal === 'exam' ? s.exam : null }); nav.push({ name: goal === 'exam' ? 'exam' : 'level' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 2b. Which exam? (exam goal only; the learner chooses, nothing is preselected) ---------- */
const EXAM_INFO: Record<string, { ko: string; en: string }> = {
  HSK: { ko: '중국어 능력 시험 · 1~9급', en: 'Chinese proficiency test · levels 1–9' },
  JLPT: { ko: '일본어 능력 시험 · N5~N1', en: 'Japanese proficiency test · N5–N1' },
  FLEX: { ko: '한국 취업·자격용 튀르키예어 시험', en: 'Turkish test for Korean jobs and credentials' },
  TYS: { ko: '유누스 엠레 국제 튀르키예어 인증 시험', en: 'Yunus Emre international Turkish certificate' },
  UKBI: { ko: '인도네시아어 능력 시험', en: 'Indonesian proficiency test' },
  OPI: { ko: '인도네시아어 말하기 인터뷰 시험', en: 'Indonesian oral proficiency interview' },
  'TOEIC L&R': { ko: '토익 듣기·읽기 (점수제)', en: 'TOEIC Listening & Reading (scored)' },
  'TOEIC S&W': { ko: '토익 말하기·쓰기', en: 'TOEIC Speaking & Writing' },
};

/** Chinese and Japanese exam goal: start straight at a group of levels, or take the level test. `band` is the placement band to start at. */
const EXAM_GROUPS: Record<ExamTL, { id: string; band: number; img: ImgKey; title: G; sub: G }[]> = { zh: [
  { id: '1-3', band: 0, img: 'icon_beginner', title: { ko: 'HSK 1–3급', en: 'HSK 1–3' }, sub: { ko: '기초 단어와 문장부터, 1급에서 시작해요', en: 'Basic words and sentences, starting at HSK 1' } },
  { id: '4-6', band: 4, img: 'icon_elementary', title: { ko: 'HSK 4–6급', en: 'HSK 4–6' }, sub: { ko: '중급 단어와 문장으로, 4급에서 시작해요', en: 'Intermediate words and sentences, starting at HSK 4' } },
  { id: '7-9', band: 7, img: 'icon_advanced', title: { ko: 'HSK 7–9급', en: 'HSK 7–9' }, sub: { ko: '고급 표현과 어휘로, 7급에서 시작해요', en: 'Advanced words and expressions, starting at HSK 7' } },
], ja: [
  { id: 'n5-n4', band: 0, img: 'icon_beginner', title: { ko: 'JLPT N5–N4', en: 'JLPT N5–N4' }, sub: { ko: '히라가나부터 기초 단어와 문장까지, 처음부터 시작해요', en: 'From hiragana to basic words and sentences' } },
  { id: 'n3-n2', band: 3, img: 'icon_elementary', title: { ko: 'JLPT N3–N2', en: 'JLPT N3–N2' }, sub: { ko: '중급 단어와 문법으로, N3에서 시작해요', en: 'Intermediate words and grammar, starting at N3' } },
  { id: 'n1', band: 5, img: 'icon_advanced', title: { ko: 'JLPT N1', en: 'JLPT N1' }, sub: { ko: '고급 표현과 어휘로, N1에서 시작해요', en: 'Advanced words and expressions, N1' } },
] };

export function ExamScreen() {
  const { s, set } = useStore();
  const { setCp } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const etl = hasExamMap(L.code) ? L.code : null;
  const groups = etl ? EXAM_GROUPS[etl] : null;
  const [exam, setExam] = useState<string | null>(s.exam && L.exams.some((e) => e.label === s.exam) ? s.exam : L.exams.length === 1 ? L.exams[0].label : null);
  const [group, setGroup] = useState<string | null>(null); // an EXAM_GROUPS id, or 'test'
  const finish = () => {
    set({ exam });
    const g = groups?.find((x) => x.id === group);
    if (!g || !etl) { nav.push({ name: 'levelTest' }); return; }
    set({ level: BAND_TO_LEVEL[g.band], onboarded: true, ...examStart(s, etl, g.band) });
    setCp({ placementBand: g.band, placementLabel: bandLabel(etl, Math.max(1, g.band), nl), startWeek: startWeekFor(etl, g.band), calib: [], calibAsked: false });
    nav.reset({ name: 'tabs', tab: 'learn' });
  };
  return (
    <PickScreen L={L} onBack={nav.back} disabled={groups ? !group : !exam} onNext={finish}
      title={groups ? (ko ? '지금 실력이 어느 정도예요?' : 'How much do you know?') : ko ? '어떤 시험을 준비하나요?' : 'Which exam are you preparing for?'}
      sub={etl ? (ko ? `${EXAM_TRACK[etl].name} 기준으로 하나를 고르세요` : `Pick one for ${EXAM_TRACK[etl].name}`) : ko ? '고른 시험에 맞춰 레벨 테스트와 코스를 준비해요' : 'The level test and course follow your exam'}>
      {groups ? (
        <>
          {groups.map((g) => <Choice key={g.id} on={group === g.id} onPress={() => setGroup(g.id)} img={g.img} title={g.title[nl]} sub={g.sub[nl]} />)}
          <Choice on={group === 'test'} onPress={() => setGroup('test')} img="icon_leveltest"
            title={ko ? '실력을 잘 모르겠어요' : 'I am not sure'} sub={ko ? '레벨 테스트로 맞는 급수를 찾아 드려요' : 'A level test finds the right level for you'} />
        </>
      ) : L.exams.map((e) => (
        <Tap key={e.label} onPress={() => setExam(e.label)} style={{ marginBottom: 14 }}>
          <View style={[st.card, sel(exam === e.label), { padding: 16, flexDirection: 'row', alignItems: 'center' }]}>
            <ExamChip label={e.label} color={e.color} active />
            <Text style={{ flex: 1, marginLeft: 12, fontSize: 14, color: C.sub, lineHeight: 20 }}>{EXAM_INFO[e.label]?.[nl] ?? ''}</Text>
          </View>
        </Tap>
      ))}
    </PickScreen>
  );
}

/* ---------- 3. How much do you know? ---------- */
function Choice({ on, onPress, img, title, sub }: { on: boolean; onPress: () => void; img: ImgKey; title: string; sub: string }) {
  return (
    <Tap onPress={onPress} style={{ marginBottom: 14 }}>
      <View style={[st.card, sel(on), { flexDirection: 'row', alignItems: 'center', padding: 14 }]}>
        <Image source={IMG[img].src} style={{ height: 56, width: 56 * IMG[img].ar, marginRight: 14 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: C.text }}>{title}</Text>
          <Text style={{ fontSize: 13, color: C.sub, marginTop: 3, lineHeight: 18 }}>{sub}</Text>
        </View>
      </View>
    </Tap>
  );
}

/** The layout of the conversation level screen and the exam screen: title, peeking mascot, cards, Continue. */
function PickScreen({ L, title, sub, onBack, disabled, onNext, children }: { L: Lang; title: string; sub: string; onBack: () => void; disabled: boolean; onNext: () => void; children: React.ReactNode }) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title={title} sub={sub} onBack={onBack} />
        <View style={{ alignItems: 'center', marginBottom: -16, zIndex: 3 }}>
          <Mascot k={L.img.peek} width={170 * IMG[L.img.peek].ar} />
        </View>
        <View style={{ paddingHorizontal: 22, paddingTop: 12 }}>{children}</View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={disabled} onPress={onNext} />
      </Footer>
    </Screen>
  );
}

/* Two choices only. "처음이에요" starts at week 1 right away; anything else goes to the adaptive test,
   which places the learner in the right band and sets the start week automatically. */
export function LevelScreen() {
  const { s, set } = useStore();
  const { setCp } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const speak = s.goal !== 'exam';
  const [entry, setEntry] = useState<'new' | 'some' | 'many' | null>(null);
  const finish = () => {
    if (entry === 'some' || entry === 'many') { nav.push({ name: 'levelTest' }); return; }
    const band = 0;
    set({ level: BAND_TO_LEVEL[band], onboarded: true });
    setCp({ placementBand: band, placementLabel: bandLabel(L.code, band, nl, s.goal === 'exam' ? 'exam' : 'conversation'), startWeek: startWeekFor(L.code, band), calib: [], calibAsked: false });
    nav.reset({ name: 'tabs', tab: 'learn' });
  };
  return (
    <PickScreen L={L} onBack={nav.back} disabled={!entry} onNext={finish} title={ko ? '지금 실력이 어느 정도예요?' : 'How much do you know?'}
      sub={speak ? (ko ? '회화 기준으로 하나를 고르세요' : 'Pick one for conversation') : (ko ? `${s.exam ?? '시험'} 기준으로 하나를 고르세요` : `Pick one for ${s.exam ?? 'the exam'}`)}>
          <Choice on={entry === 'new'} onPress={() => setEntry('new')} img="icon_beginner"
            title={ko ? '처음이에요' : 'I am new'}
            sub={speak ? (ko ? '성조와 병음, 첫 인사부터 시작해요' : 'Start with tones, pinyin and greetings') : (ko ? '성조와 병음부터 바로 시작해요' : 'Start from tones and pinyin')} />
          {/* exam goal: named by the exam's own levels (HSK 1급 … for Chinese); conversation goal: plain wording */}
          <Choice on={entry === 'some'} onPress={() => setEntry('some')} img="icon_leveltest"
            title={speak ? (ko ? '간단한 대화는 해요' : 'I can have simple chats') : ko ? `${BAND_LABEL[L.code][1]}~${BAND_LABEL[L.code][2]} 정도 알아요` : `I know ${BAND_LABEL[L.code][1]}–${BAND_LABEL[L.code][2]}`}
            sub={speak ? (ko ? '짧은 테스트(5~8문제)로 맞는 단계를 찾아 드려요' : 'A short test (5–8 questions) finds your level') : ko ? '짧은 테스트(5~8문제)로 맞는 급수를 찾아 드려요' : 'A short test (5–8 questions) finds your level'} />
          <Choice on={entry === 'many'} onPress={() => setEntry('many')} img="icon_advanced"
            title={speak ? (ko ? '일상 대화는 자연스러워요' : 'I can hold everyday conversations') : ko ? `${BAND_LABEL[L.code][3]} 이상 알아요` : `I know ${BAND_LABEL[L.code][3]} or higher`}
            sub={ko ? '같은 테스트로 더 높은 단계부터 시작할 수 있어요' : 'The same test can place you at a higher level'} />
    </PickScreen>
  );
}

/* ---------- 3b. Placement test: adaptive, listening + reading, no speaking ---------- */
// Starts at band 2, two right in a band moves up, a miss moves down (see src/placement.ts).
// Items mix hand-written anchors with items generated from the daily-course content, so a retake differs.
const BAND_TO_LEVEL: Level[] = ['A1', 'A1', 'A2', 'B1', 'B1', 'C1', 'C1', 'C1', 'C1', 'C1'];
/** Opens the exam map (HSK, JLPT) at the first lesson of `band`. */
const examStart = (s: State, tl: ExamTL, band: number) => {
  const { ck, start } = EXAM_TRACK[tl];
  return { unit: { ...s.unit, [ck]: start(band) }, unlocked: { ...s.unlocked, [ck]: start(band) } };
};

/** Which course this test places: exam prep (with the exam's name) or everyday conversation. */
function TrackBadge({ exam, name, nl }: { exam: boolean; name: string | null; nl: NL }) {
  const ko = nl === 'ko';
  const text = exam ? `${ko ? '시험 준비' : 'Exam prep'}${name ? ` · ${name}` : ''}` : ko ? '일상 회화' : 'Conversation';
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 5 }}>
      <Ionicons name={exam ? 'school' : 'chatbubbles'} size={15} color={C.coralText} />
      <Text style={{ marginLeft: 6, fontWeight: '800', fontSize: 13, color: C.coralText }}>{text}</Text>
    </View>
  );
}

export function LevelTestScreen() {
  const { s, set } = useStore();
  const { setCp, track } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const { height } = useScreenSize();
  const isExam = s.goal === 'exam';
  const examName = s.exam ?? L.exams[0].label;
  const top = maxBand(L.code, isExam ? 'exam' : 'conversation');
  const bank = useMemo(() => sessionBank(L.code, 8, track, top), [L.code, track, top]);
  const sizes = [0, ...bank.map((b) => b.length)];
  const [hist, setHist] = useState<Answer[]>([]);
  const [showText, setShowText] = useState(false);
  const [started, setStarted] = useState(false);
  const [heroW, setHeroW] = useState(0); // width of the mascot box on the notice screen
  const step = nextStep(hist, top > 5 ? 24 : 15, sizes, top);
  const item = !step.done ? bank[step.band - 1][step.idx] : null;
  const opts = useMemo(() => (item ? shuffle(item.opts.map((g, i) => ({ g, k: `${i}`, ok: i === 0 }))) : []), [item]);
  useLayoutEffect(() => { stopAllSpeech(); }, [hist.length]);
  useEffect(() => {
    if (started && item?.listen) say(item.t, L.tts);
  }, [item, L.tts, started]);

  if (!started) {
    // Notice before the test: says what the test does and that it places the learner in the course.
    const bullets = isExam
      ? (ko
        ? ['약 15문제, 듣고 뜻 고르기', '맞힐수록 어려워져요', `결과로 ${examName} 단계와 시작 단원을 정해 드려요`]
        : ['About 15 questions, listen and choose the meaning', 'Gets harder as you go right', `Your result sets your ${examName} level and starting unit`])
      : (ko
        ? ['약 15문제, 듣고 뜻 고르기', '맞힐수록 어려워져요', '결과로 회화 코스의 시작 단원을 정해 드려요']
        : ['About 15 questions, listen and choose the meaning', 'Gets harder as you go right', 'Your result sets where your conversation course starts']);
    return (
      <Screen>
        <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
        </View>
        <ScrollView contentContainerStyle={{ padding: 22, paddingTop: 12 }}>
          <View style={{ alignItems: 'center' }}>
            <TrackBadge exam={isExam} name={s.exam} nl={nl} />
            <Text style={{ fontSize: 26, fontWeight: '800', color: C.coralText, marginTop: 14, textAlign: 'center' }}>{ko ? '먼저 레벨 테스트를 봐요' : 'First, a short level test'}</Text>
            <Text style={{ fontSize: 15, color: C.text, marginTop: 10, textAlign: 'center', lineHeight: 22 }}>
              {isExam
                ? (ko ? `${examName} 준비 코스는 이 테스트 결과로 시작 위치를 정해요. ${examName} 단계 중 지금 실력에 맞는 곳부터 시작합니다.` : `The exam-prep course starts where this test places you, at the ${examName} level that fits your skill now.`)
                : (ko ? '회화 코스의 시작 단원을 정하는 테스트예요.' : 'This test sets where your conversation course starts.')}
            </Text>
          </View>
          {/* the login screen's hopping, waving mascot sits behind the card */}
          <View style={{ height: 270, marginTop: 12 }} onLayout={(e) => setHeroW(e.nativeEvent.layout.width)} pointerEvents="none">
            {heroW > 0 ? <CutePanda k={L.img.wave} w={heroW} h={260} /> : null}
          </View>
          <Card style={{ padding: 18, marginTop: -22 }}>
            {bullets.map((b) => (
              <Text key={b} style={{ fontSize: 15, color: C.text, marginVertical: 5 }}>• {b}</Text>
            ))}
          </Card>
        </ScrollView>
        <Footer><FlatCTA label={ko ? '테스트 시작' : 'Start test'} onPress={() => setStarted(true)} /></Footer>
      </Screen>
    );
  }

  if (step.done) {
    const band = step.band;
    const week = startWeekFor(L.code, band);
    const label = bandLabel(L.code, band, nl, s.goal === 'exam' ? 'exam' : 'conversation');
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} maxH={height * 0.42} />
        <Text style={{ fontSize: 28, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: -24 }}>{tr('levelResult', nl)}</Text>
        <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 4, marginBottom: 16 }}>{ko ? `${hist.length}문제 중 ${hist.filter((h) => h.ok).length}개 정답` : `${hist.filter((h) => h.ok).length} of ${hist.length} correct`}</Text>
        <Card style={{ marginHorizontal: 22, padding: 20, alignItems: 'center' }}>
          <TrackBadge exam={isExam} name={s.exam} nl={nl} />
          <Text style={{ fontSize: 32, fontWeight: '800', color: C.coralText, marginTop: 10 }}>{label}</Text>
          <Text style={{ fontSize: 13, color: C.sub, marginTop: 4 }}>{isExam ? (ko ? `${examName} 준비 코스로 시작해요` : 'You will start the exam-prep course') : ko ? '회화 실력은 이 정도 수준이에요' : 'Your conversation level is about this'}</Text>
          <Text style={{ fontSize: 16, color: C.text, marginTop: 8, fontWeight: '600' }}>{ko ? '이 단원부터 시작해요' : 'Starting from this unit'}</Text>
          <Text style={{ fontSize: 13, color: C.sub, marginTop: 6, textAlign: 'center', lineHeight: 19 }}>
            {week > 1
              ? ko ? '앞 단원은 자유 복습으로 열어 둬요. 첫 3일 결과를 보고 다시 조정해 드릴게요.' : 'Earlier units stay open for review. We will adjust after your first 3 days.'
              : ko ? '발음과 기초부터 차근차근 시작해요.' : 'We will start with sounds and basics.'}
          </Text>
        </Card>
        <View style={{ flex: 1 }} />
        <Footer><FlatCTA label="Continue" onPress={() => { const ex = hasExamMap(s.tl) && s.goal === 'exam' ? examStart(s, s.tl, band) : {}; set({ level: BAND_TO_LEVEL[band], onboarded: true, ...ex }); setCp({ placementBand: band, placementLabel: label, startWeek: week, calib: [], calibAsked: false }); nav.reset({ name: 'tabs', tab: 'learn' }); }} /></Footer>
      </View>
    );
  }

  const answer = (ok: boolean) => { setShowText(false); setHist([...hist, { band: step.band, idx: step.idx, ok }]); };
  const roman = L.code === 'zh' || L.code === 'ja';
  return (
    <Screen>
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={Math.min(1, (hist.length + 1) / 15)} style={{ flex: 1, marginLeft: 12 }} />
        </View>
        <View style={{ alignItems: 'center', marginTop: 10 }}><TrackBadge exam={isExam} name={s.exam} nl={nl} /></View>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 8 }}>{ko ? (isExam ? '레벨 테스트 · 단어와 문장 뜻 · 맞힐수록 어려워져요' : '레벨 테스트 · 대화 문장 위주 · 맞힐수록 어려워져요') : isExam ? 'Level test · words and sentences · gets harder as you go' : 'Level test · conversation sentences · gets harder as you go'}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 22 }}>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center' }}>{item!.listen ? (ko ? '듣고 뜻을 고르세요' : 'Listen and choose the meaning') : ko ? '뜻을 고르세요' : 'Choose the meaning'}</Text>
        <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
          {item!.listen ? (
            <>
              <BigRound icon="volume-high" onPress={() => say(item!.t, L.tts)} size={64} />
              {showText ? (
                <>
                  <Text style={{ fontSize: 22, fontWeight: '700', color: C.text, textAlign: 'center', marginTop: 6 }}>{item!.t}</Text>
                  {roman ? <Text style={{ color: C.sub, marginTop: 4, textAlign: 'center' }}>{item!.r}</Text> : null}
                </>
              ) : (
                <Pressable onPress={() => setShowText(true)} style={{ marginTop: 6 }}>
                  <Text style={{ color: C.coralText, fontWeight: '600' }}>{ko ? '글자 보기' : 'Show text'}</Text>
                </Pressable>
              )}
            </>
          ) : (
            <>
              <Text style={{ fontSize: 24, fontWeight: '700', color: C.text, textAlign: 'center' }} onPress={() => say(item!.t, L.tts)}>{item!.t}</Text>
              {roman ? <Text style={{ color: C.sub, marginTop: 6, textAlign: 'center' }}>{item!.r}</Text> : null}
            </>
          )}
        </Card>
        {opts.map((o, k) => (
          <Option key={`${hist.length}-${o.k}`} n={k + 1} title={o.g[nl]} onPress={() => answer(o.ok)} />
        ))}
        <Pressable onPress={() => answer(false)} style={{ alignItems: 'center', paddingVertical: 12 }}>
          <Text style={{ color: C.sub, fontWeight: '600' }}>{ko ? '모르겠어요' : "I don't know"}</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

export function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
export function pickOthers(w: number, n: number, total = 6) {
  return shuffle([...Array(total).keys()].filter((x) => x !== w)).slice(0, n);
}

const s2 = StyleSheet.create({
  goalT: { fontSize: 18, fontWeight: '600', color: C.text },
  goalS: { fontSize: 14, color: C.sub, marginTop: 3 },
});
