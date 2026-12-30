import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { G, LANGS, LANG_ORDER, Lang, NL, TL, targetsFor } from '../content';
import { ExamArt, Flag, SpeakArt, Stage, Bubble } from '../art';
import { CutePanda } from '../components/CutePanda';
import { SaveToFirebaseModal } from '../components/SaveToFirebaseModal';
import { tr } from '../i18n';
import { IMG, ImgKey } from '../images';
import { useNav } from '../nav';
import { canAccessTrack } from '../lib/accessControl';
import { safeQuizHint } from '../lib/quizEngine';
import { useAuth } from '../lib/auth';
import { shuffle, shuffleOrder } from '../lib/shuffle';
import { Level, State, useCourseProgress, useStore, useSubscription } from '../store';
import { C } from '../theme';
import { Answer, BAND_LABEL, bandLabel, conservativeStartWeek, maxBand, nextStep, sessionBank, startWeekFor } from '../placement';
import { BigRound, Card, ExamChip, FlatCTA, FullMascot, Mascot, Option, Progress, RoundIcon, Screen, Tap, say, st, stopAllSpeech } from '../ui';
import { EXAM_TRACK, ExamKey, ExamTL, examKeyOf, examTrackOf, hasExamMap } from '../daily';

function Footer({ children }: { children: React.ReactNode }) {
  const ins = useSafeAreaInsets();
  return <View style={{ paddingHorizontal: 22, paddingTop: 10, paddingBottom: Math.max(ins.bottom, 16) }}>{children}</View>;
}

function StepPills({ step, total = 4 }: { step: number; total?: number }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 10 }}>
      {Array.from({ length: total }, (_, idx) => (
        <View
          key={idx}
          style={{
            height: 6,
            width: idx + 1 === step ? 28 : 14,
            borderRadius: 3,
            backgroundColor: idx + 1 <= step ? C.coral : '#F0DBD5',
          }}
        />
      ))}
    </View>
  );
}

function Header({ title, sub, onBack, step }: { title: string; sub: string; onBack?: () => void; step?: number }) {
  return (
    <View style={{ paddingTop: 18, paddingHorizontal: 22, marginBottom: 16 }}>
      {onBack ? <View style={{ position: 'absolute', left: 14, top: 14, zIndex: 2 }}><RoundIcon name="chevron-back" size={34} color={C.coral} onPress={onBack} /></View> : null}
      {step ? <StepPills step={step} /> : null}
      <Text style={[st.h1, onBack ? { paddingHorizontal: 34, fontSize: 22 } : null]}>{title}</Text>
      <Text style={st.h1sub}>{sub}</Text>
    </View>
  );
}

const sel = (on: boolean) => (on ? { borderColor: C.coral, borderWidth: 2.5 } : { borderColor: 'transparent', borderWidth: 2.5 });

/* ---------- 0. Which language do you speak? (No login wall — straight into mascot onboarding!) ---------- */
export function NativeScreen() {
  const { s, set } = useStore();
  const auth = useAuth();
  const nav = useNav();
  const [nl, setNl] = useState<NL>(s.nl ?? 'ko');
  const [name, setName] = useState(s.name === 'Kris' ? '' : s.name);
  const opts: { code: NL; flag: ImgKey; title: string; sub: string }[] = [
    { code: 'ko', flag: 'flag_kr', title: '한국어', sub: 'Korean · 한국어로 안내받을게요' },
    { code: 'en', flag: 'flag_us', title: 'English', sub: 'I speak English' },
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
            <Bubble text="안녕하세요!" style={{ left: 10, top: 6 }} />
            <Bubble text="Let's go!" style={{ right: 10, top: 6 }} />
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
          {auth.enabled && !auth.session ? (
            <Pressable onPress={() => nav.push({ name: 'login', promptReason: 'profile' })} style={{ alignItems: 'center', marginTop: 14 }}>
              <Text style={{ fontSize: 13.5, color: C.coralText, fontWeight: '700' }}>
                {nl === 'ko' ? '이미 계정이 있나요? 바로 로그인하기 →' : 'Already have an account? Sign in →'}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label={nl === 'ko' ? '가입 없이 바로 시작하기' : 'Start without signing up'} onPress={() => { set({ nl, name: name.trim() }); nav.push({ name: 'language' }); }} />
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
        <FlatCTA label="Continue" disabled={!tl} onPress={() => { set({ tl, exam: null, sub: { ...s.sub, activeLanguage: tl } }); nav.push({ name: 'goal' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 4-Step Mascot Onboarding · Step 1/4: Choose Your Goal ---------- */
const EXAM_RANGE: Record<string, G> = {
  HSK: { ko: '1–9급', en: '1–9' },
  JLPT: { ko: 'N5–N1', en: 'N5–N1' },
  UKBI: { ko: '1–7등급', en: '1–7' },
  OPI: { ko: 'NL–S', en: 'NL–S' },
  FLEX: { ko: '3C–1A', en: '3C–1A' },
  TYS: { ko: 'Pre-A1–C2', en: 'Pre-A1–C2' },
};

export function GoalScreen() {
  const { s, set } = useStore();
  const { sub, isAdmin } = useSubscription();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const L = LANGS[s.tl ?? 'zh'];
  const [goal, setGoal] = useState(s.goal);
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header step={1} title={nl === 'ko' ? '학습 목적을 골라 주세요' : 'Choose Your Goal'} sub={tr('goalSub', nl)} onBack={nav.back} />
        <View style={{ paddingHorizontal: 22 }}>
          <Tap onPress={() => setGoal('speak')} style={{ marginTop: 42, marginBottom: 4 }}>
            <View style={[st.card, sel(goal === 'speak')]}>
              <SpeakArt L={L} nl={nl} />
              <View style={{ padding: 14 }}>
                <Text style={s2.goalT}>Speak with Locals</Text>
                <Text style={s2.goalS}>{tr('speakLocals', nl)}</Text>
              </View>
            </View>
          </Tap>
          <Tap onPress={() => setGoal('exam')} style={{ marginTop: 52 }}>
            <View style={[st.card, sel(goal === 'exam')]}>
              <ExamArt L={L} />
              <View style={{ padding: 14 }}>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Text style={[s2.goalT, { marginRight: 8 }]}>Exam Prep{tr('examPrep', nl)}</Text>
                  <View pointerEvents="none" style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: -6 }}>
                    {L.exams.map((x) => <ExamChip key={x.label} label={`${x.label}${EXAM_RANGE[x.label] ? ` · ${EXAM_RANGE[x.label][nl]}` : ''}`} color={x.color} active />)}
                  </View>
                </View>
                <Text style={s2.goalS}>{nl === 'ko' ? '시험 종류를 골라요' : 'Choose your exam'}</Text>
              </View>
            </View>
          </Tap>
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!goal} onPress={() => {
          const wantedTrack = goal === 'exam' ? 'exam' : 'general';
          if (!canAccessTrack(sub, wantedTrack, isAdmin)) {
            nav.push({ name: 'pricing', reason: 'track', recommended: 'plus' });
            return;
          }
          const pickedExam = goal === 'exam' ? (s.exam && L.exams.some((e) => e.label === s.exam) ? s.exam : L.exams[0]?.label ?? null) : null;
          set({ goal, exam: pickedExam, sub: { ...s.sub, activeTrack: s.sub.activeTrack ?? wantedTrack } });
          if (goal === 'exam' && L.exams.length > 1) nav.push({ name: 'exam' });
          else nav.push({ name: 'dailyGoal' });
        }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 4-Step Mascot Onboarding · Step 2/4: Daily Study Time (5/10/15/20 min) ---------- */
const DAILY_GOALS: { mins: 5 | 10 | 15 | 20; icon: string; titleKo: string; titleEn: string; subKo: string; subEn: string }[] = [
  { mins: 5, icon: '🌱', titleKo: '하루 5분 · 가볍게', titleEn: '5 min / day · Casual', subKo: '매일 1세션씩 부담 없이 습관 만들기', subEn: '1 quick session a day to build the habit' },
  { mins: 10, icon: '🔥', titleKo: '하루 10분 · 추천', titleEn: '10 min / day · Recommended', subKo: '딱 집중되는 2세션, 가장 인기 있는 속도', subEn: '2 focused sessions — our most popular pace' },
  { mins: 15, icon: '🚀', titleKo: '하루 15분 · 탄탄하게', titleEn: '15 min / day · Steady', subKo: '단어 + 문장 + 밈 퀴즈까지 빠르게 성장', subEn: 'Vocab, sentences & meme quizzes at a brisk pace' },
  { mins: 20, icon: '🏆', titleKo: '하루 20분+ · 몰입', titleEn: '20 min / day · Intensive', subKo: '시험 합격·현지 회화 최단기 달성 목표', subEn: 'Fast-track exam mastery or fluent travel' },
];

export function DailyGoalScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const [mins, setMins] = useState<5 | 10 | 15 | 20>(s.dailyMinutes ?? 10);

  return (
    <PickScreen
      L={L}
      step={2}
      onBack={nav.back}
      disabled={false}
      onNext={() => {
        set({ dailyMinutes: mins });
        nav.push({ name: 'hintPref' });
      }}
      title={ko ? '하루에 얼마나 공부할까요?' : 'What is your daily goal?'}
      sub={ko ? '언제든지 프로필에서 바꿀 수 있어요' : 'You can adjust this anytime in Profile'}
    >
      {DAILY_GOALS.map((g) => {
        const on = mins === g.mins;
        return (
          <Tap key={g.mins} onPress={() => setMins(g.mins)} style={{ marginBottom: 12 }}>
            <View style={[st.card, sel(on), { flexDirection: 'row', alignItems: 'center', padding: 15 }]}>
              <Text style={{ fontSize: 30, marginRight: 14 }}>{g.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16.5, fontWeight: '800', color: C.text }}>{ko ? g.titleKo : g.titleEn}</Text>
                <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{ko ? g.subKo : g.subEn}</Text>
              </View>
              <Ionicons name={on ? 'checkmark-circle' : 'ellipse-outline'} size={23} color={on ? C.coral : C.muted} />
            </View>
          </Tap>
        );
      })}
    </PickScreen>
  );
}

/* ---------- 4-Step Mascot Onboarding · Step 3/4: Pronunciation Hint Default ---------- */
const HINT_SAMPLE: Record<TL, { labelKo: string; labelEn: string; text: string; hint: string; meaningKo: string; meaningEn: string }> = {
  zh: { labelKo: '병음 (Pinyin)', labelEn: 'Pinyin', text: '你好！请给我一杯咖啡。', hint: 'Nǐ hǎo! Qǐng gěi wǒ yì bēi kāfēi.', meaningKo: '안녕하세요! 커피 한 잔 주세요.', meaningEn: 'Hello! A cup of coffee, please.' },
  ja: { labelKo: '후리가나 / 로마자', labelEn: 'Furigana / Romaji', text: 'コーヒーを ください。', hint: 'Kōhī o kudasai.', meaningKo: '커피 주세요.', meaningEn: 'Coffee, please.' },
  en: { labelKo: '발음·핵심 표현 힌트', labelEn: 'Pronunciation & phrase hints', text: 'Could I have a coffee, please?', hint: 'Could I (쿠다이) · polite request', meaningKo: '커피 한 잔 주시겠어요?', meaningEn: 'Polite café order' },
  tr: { labelKo: '접미사·모음조화 힌트', labelEn: 'Suffix & vowel harmony hints', text: 'Bir kahve alabilir miyim?', hint: 'al-abil-ir mi-yim (받을 수 있을까요)', meaningKo: '커피 한 잔 받을 수 있을까요?', meaningEn: 'May I have a coffee?' },
  id: { labelKo: '접사·어근 힌트', labelEn: 'Affix & root hints', text: 'Saya mau pesan kopi satu.', hint: 'pesan (주문하다) · satu (하나)', meaningKo: '커피 하나 주문할게요.', meaningEn: 'I want to order one coffee.' },
};

export function HintPrefScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const tl: TL = s.tl ?? 'zh';
  const L = LANGS[tl];
  const sample = HINT_SAMPLE[tl];
  const [showHints, setShowHints] = useState(s.showHintsDefault ?? true);

  return (
    <PickScreen
      L={L}
      step={3}
      onBack={nav.back}
      disabled={false}
      onNext={() => {
        set({ showHintsDefault: showHints });
        nav.push({ name: 'level' });
      }}
      title={ko ? '발음 힌트를 기본으로 보여드릴까요?' : 'Show pronunciation hints by default?'}
      sub={ko ? `${sample.labelKo} · 문제 풀 때도 언제든 켜고 끌 수 있어요` : `${sample.labelEn} · You can toggle anytime during lessons`}
    >
      {/* Live preview card */}
      <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center', borderWidth: 1.5, borderColor: C.lineSoft }}>
        <View style={{ backgroundColor: C.coralSoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 10 }}>
          <Text style={{ fontSize: 11.5, fontWeight: '800', color: C.coralText }}>
            {ko ? '미리보기' : 'LIVE PREVIEW'}
          </Text>
        </View>
        <Text style={{ fontSize: 22, fontWeight: '800', color: C.text, textAlign: 'center' }}>{sample.text}</Text>
        {showHints ? (
          <Text style={{ fontSize: 14, color: C.coralText, fontWeight: '700', marginTop: 6, textAlign: 'center' }}>{sample.hint}</Text>
        ) : (
          <Text style={{ fontSize: 12.5, color: C.muted, marginTop: 6, fontStyle: 'italic' }}>
            {ko ? '(힌트 숨김 · 원어 집중 모드)' : '(Hints hidden · Immersion mode)'}
          </Text>
        )}
        <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 8 }}>{ko ? sample.meaningKo : sample.meaningEn}</Text>
      </Card>

      <Tap onPress={() => setShowHints(true)} style={{ marginBottom: 12 }}>
        <View style={[st.card, sel(showHints), { flexDirection: 'row', alignItems: 'center', padding: 16 }]}>
          <Ionicons name="eye" size={24} color={C.coral} style={{ marginRight: 14 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16.5, fontWeight: '800', color: C.text }}>
              {ko ? `힌트 켜기 (${sample.labelKo} 표시)` : `Show hints (${sample.labelEn})`}
            </Text>
            <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>
              {ko ? '초보자 추천! 읽기와 발음을 빠르게 익혀요' : 'Great for beginners to read with confidence'}
            </Text>
          </View>
          <Switch value={showHints} onValueChange={setShowHints} trackColor={{ true: C.coral }} />
        </View>
      </Tap>

      <Tap onPress={() => setShowHints(false)}>
        <View style={[st.card, sel(!showHints), { flexDirection: 'row', alignItems: 'center', padding: 16 }]}>
          <Ionicons name="eye-off" size={24} color={C.sub} style={{ marginRight: 14 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16.5, fontWeight: '800', color: C.text }}>
              {ko ? '힌트 숨기기 (원어 몰입 모드)' : 'Hide hints (Immersion mode)'}
            </Text>
            <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>
              {ko ? '중급 이상 추천! 필요할 때만 상단 토글로 확인해요' : 'For learners who want pure native script first'}
            </Text>
          </View>
        </View>
      </Tap>
    </PickScreen>
  );
}

/* ---------- 2b. Which exam? (multi-exam languages) ---------- */
const EXAM_INFO: Record<string, { ko: string; en: string }> = {
  HSK: { ko: '중국어 능력 시험 · 1~9급', en: 'Chinese proficiency test · levels 1–9' },
  JLPT: { ko: '일본어 능력 시험 · N5~N1', en: 'Japanese proficiency test · N5–N1' },
  FLEX: { ko: '한국 취업·자격·공기업용 튀르키예어 능력 시험 (3C–1A, 150챕터)', en: 'Turkish proficiency exam for Korean credentials (3C–1A, 150 ch)' },
  TYS: { ko: '유누스 엠레 국제 튀르키예어 인증 시험 · 읽기·듣기·쓰기·말하기 (Pre-A1–C2, 150챕터)', en: 'Yunus Emre international Turkish exam · 4 skills (Pre-A1–C2, 150 ch)' },
  UKBI: { ko: '인도네시아어 종합 능력 시험 · 듣기·문법·읽기·쓰기 (1~7등급, 150챕터)', en: 'Indonesian proficiency test · listening, grammar, reading & writing (7 tiers, 150 ch)' },
  OPI: { ko: '인도네시아어 말하기 인터뷰 시험 · 실전 회화·롤플레이 (Novice~Superior, 150챕터)', en: 'Indonesian oral proficiency interview · speaking & role-play (7 tiers, 150 ch)' },
  'TOEIC L&R': { ko: '토익 듣기·읽기 능력 시험 · Part 1–7 (150챕터)', en: 'TOEIC Listening & Reading · Parts 1–7 (150 ch)' },
  'TOEIC S&W': { ko: '토익 말하기·쓰기 실전 시험 · 에세이·발표 (150챕터)', en: 'TOEIC Speaking & Writing · real-world tasks (150 ch)' },
};

export function ExamScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const [exam, setExam] = useState<string | null>(
    s.exam && L.exams.some((e) => e.label === s.exam) ? s.exam : L.exams[0]?.label ?? null,
  );
  return (
    <PickScreen
      L={L}
      step={1}
      onBack={nav.back}
      disabled={!exam}
      onNext={() => {
        if (!exam) return;
        set({ exam });
        nav.push({ name: 'dailyGoal' });
      }}
      title={ko ? '어떤 시험을 준비하나요?' : 'Which exam are you preparing for?'}
      sub={ko ? '시험을 고르면 그 시험 전용 커리큘럼과 실전 모의고사로 준비해요' : 'Each exam has its own curriculum and real Mock Tests'}
    >
      {L.exams.map((e) => (
        <Tap key={e.label} onPress={() => setExam(e.label)} style={{ marginBottom: 14 }}>
          <View style={[st.card, sel(exam === e.label), { padding: 16, flexDirection: 'row', alignItems: 'center' }]}>
            <ExamChip label={`${e.label}${EXAM_RANGE[e.label] ? ` · ${EXAM_RANGE[e.label][nl]}` : ''}`} color={e.color} active />
            <Text style={{ flex: 1, marginLeft: 12, fontSize: 13.5, color: C.sub, lineHeight: 20 }}>{EXAM_INFO[e.label]?.[nl] ?? ''}</Text>
          </View>
        </Tap>
      ))}
    </PickScreen>
  );
}

/* ---------- 4-Step Mascot Onboarding · Step 4/4: Starting Point Branch ---------- */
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

function PickScreen({
  L,
  title,
  sub,
  step,
  onBack,
  disabled,
  onNext,
  nextLabel = 'Continue',
  children,
}: {
  L: Lang;
  title: string;
  sub: string;
  step?: number;
  onBack: () => void;
  disabled: boolean;
  onNext: () => void;
  nextLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header step={step} title={title} sub={sub} onBack={onBack} />
        <View style={{ alignItems: 'center', marginBottom: -16, zIndex: 3 }}>
          <Mascot k={L.img.peek} width={160 * IMG[L.img.peek].ar} />
        </View>
        <View style={{ paddingHorizontal: 22, paddingTop: 12 }}>{children}</View>
      </ScrollView>
      <Footer>
        <FlatCTA label={nextLabel} disabled={disabled} onPress={onNext} />
      </Footer>
    </Screen>
  );
}

export function LevelScreen() {
  const { s, set } = useStore();
  const { setCp } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];
  const [entry, setEntry] = useState<'new' | 'know' | null>(null);

  const finish = () => {
    if (entry === 'know') {
      nav.push({ name: 'levelTest' });
      return;
    }
    // "완전 처음이에요" -> 레벨테스트 생략, 즉시 챕터 1 첫 4분 세션(learn_a)으로 직행!
    const band = 0;
    const ex = hasExamMap(s.tl) && s.goal === 'exam' ? examStart(s, s.tl, band, s.exam) : {};
    set({ level: BAND_TO_LEVEL[band], onboarded: true, ...ex });
    setCp({
      placementBand: band,
      placementLabel: bandLabel(L.code, band, nl, s.goal === 'exam' ? 'exam' : 'conversation', s.exam),
      startWeek: 1,
      skipTo: 1,
      calib: [],
      calibAsked: false,
    });
    nav.reset({ name: 'nodeSession', week: 1, nodeIndex: 0, isFirstOnboardingLesson: true });
  };

  return (
    <PickScreen
      L={L}
      step={4}
      onBack={nav.back}
      disabled={!entry}
      onNext={finish}
      nextLabel={
        entry === 'new'
          ? ko ? '지금 4분 첫 레슨 시작하기' : 'Start my 4-min first lesson'
          : entry === 'know'
            ? ko ? '적응형 레벨테스트 시작' : 'Start adaptive placement test'
            : 'Continue'
      }
      title={ko ? '어디서부터 시작할까요?' : 'Where should we start?'}
      sub={ko ? '선택에 따라 바로 첫 레슨이나 짧은 레벨테스트로 안내해 드려요' : 'Jump right into Chapter 1 or take a quick adaptive test'}
    >
      <Choice
        on={entry === 'new'}
        onPress={() => setEntry('new')}
        img="icon_beginner"
        title={ko ? '완전 처음이에요' : "I'm completely new"}
        sub={
          ko
            ? '레벨테스트 생략! 챕터 1 첫 4분 기초 세션으로 바로 시작해요'
            : 'Skip the test and jump straight into Chapter 1 (4-min first session)'
        }
      />
      <Choice
        on={entry === 'know'}
        onPress={() => setEntry('know')}
        img="icon_leveltest"
        title={ko ? '이미 조금 알아요' : 'I already know a little'}
        sub={
          ko
            ? '최대 15문제 적응형 레벨테스트로 딱 맞는 시작 챕터를 찾아드려요 (모르겠어요 스킵 가능)'
            : 'Take a 12–15 question adaptive placement test (with Skip) to unlock earlier chapters'
        }
      />
    </PickScreen>
  );
}

/* ---------- 3b. Adaptive Placement Test (Phase 0 spec) ---------- */
const BAND_TO_LEVEL: Level[] = ['A1', 'A1', 'A2', 'B1', 'B1', 'C1', 'C1', 'C1', 'C1', 'C1'];
const examStart = (s: State, tl: ExamTL, band: number, exam?: string | null) => {
  const { ck, start } = examTrackOf(tl, exam ?? s.exam);
  return { unit: { ...s.unit, [ck]: start(band) }, unlocked: { ...s.unlocked, [ck]: start(band) } };
};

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
  const auth = useAuth();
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
  const [heroW, setHeroW] = useState(0);
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  // Spec: Max 12-15 questions, starts at Tier 1, early stop at 4 cumulative wrong+skip.
  const maxQ = 15;
  const step = nextStep(hist, maxQ, sizes, top);
  const item = !step.done ? bank[step.band - 1][step.idx] : null;
  const opts = useMemo(() => (item ? shuffleOrder(item.opts).map((i) => ({ g: item.opts[i], k: `${i}`, ok: i === 0 })) : []), [item]);

  useLayoutEffect(() => { stopAllSpeech(); }, [hist.length]);
  useEffect(() => {
    if (started && item?.listen) say(item.t, L.tts);
  }, [item, L.tts, started]);

  // Offer Firebase save modal right after finishing placement as a guest
  useEffect(() => {
    if (step.done && auth.enabled && !auth.session && !s.signupPromptSeen) {
      const t = setTimeout(() => setSaveModalOpen(true), 600);
      return () => clearTimeout(t);
    }
  }, [step.done, auth.enabled, auth.session, s.signupPromptSeen]);

  if (!started) {
    const bullets = ko
      ? [
          '기초(Tier 1)에서 시작해 연속 정답 시 난이도 자동 상승 (최대 15문제)',
          '모르는 문제는 찍지 말고 [모르겠어요 (Skip)] 버튼을 눌러주세요',
          '누적 오답 + 스킵이 4회 도달하면 즉시 조기 종료되어 시간이 절약돼요',
          '판정 실력보다 반 단계 보수적으로 시작 챕터를 배정하고 이전 챕터를 모두 열어드려요',
        ]
      : [
          'Starts at Tier 1 and adapts upward on streaks (max 15 questions)',
          'Tap "I don\'t know (Skip)" anytime to prevent lucky guesses',
          'Stops early automatically at 4 cumulative mistakes + skips',
          'Places you half a step conservatively and unlocks all earlier chapters',
        ];
    return (
      <Screen>
        <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
        </View>
        <ScrollView contentContainerStyle={{ padding: 22, paddingTop: 12 }}>
          <View style={{ alignItems: 'center' }}>
            <TrackBadge exam={isExam} name={s.exam} nl={nl} />
            <Text style={{ fontSize: 25, fontWeight: '800', color: C.coralText, marginTop: 14, textAlign: 'center' }}>
              {ko ? '적응형 레벨 테스트' : 'Adaptive Placement Test'}
            </Text>
            <Text style={{ fontSize: 14.5, color: C.text, marginTop: 8, textAlign: 'center', lineHeight: 21 }}>
              {ko ? '약 2분이면 내 실력에 꼭 맞는 시작 챕터를 찾아드려요.' : 'Find your exact starting chapter in about 2 minutes.'}
            </Text>
          </View>
          <View style={{ height: 240, marginTop: 10 }} onLayout={(e) => setHeroW(e.nativeEvent.layout.width)} pointerEvents="none">
            {heroW > 0 ? <CutePanda k={L.img.wave} w={heroW} h={230} /> : null}
          </View>
          <Card style={{ padding: 18, marginTop: -22 }}>
            {bullets.map((b) => (
              <Text key={b} style={{ fontSize: 14, color: C.text, marginVertical: 5, lineHeight: 20 }}>• {b}</Text>
            ))}
          </Card>
        </ScrollView>
        <Footer><FlatCTA label={ko ? '테스트 시작하기' : 'Start placement test'} onPress={() => setStarted(true)} /></Footer>
      </Screen>
    );
  }

  if (step.done) {
    const band = step.band;
    // Half-step conservative placement + auto-unlock all earlier chapters
    const week = conservativeStartWeek(L.code, band);
    const label = bandLabel(L.code, band, nl, isExam ? 'exam' : 'conversation', s.exam);
    const rightCount = hist.filter((h) => h.ok && !h.skipped).length;
    const skipCount = hist.filter((h) => h.skipped).length;

    const applyPlacement = () => {
      const ex = hasExamMap(s.tl) && s.goal === 'exam' ? examStart(s, s.tl, Math.max(0, band - 1), s.exam) : {};
      set({ level: BAND_TO_LEVEL[band], onboarded: true, ...ex });
      setCp({
        placementBand: band,
        placementLabel: label,
        startWeek: week,
        skipTo: week, // unlock all chapters prior to the conservatively assigned starting chapter
        calib: [],
        calibAsked: false,
      });
    };

    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} maxH={height * 0.34} />
        <Text style={{ fontSize: 26, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: -22 }}>
          {tr('levelResult', nl)}
        </Text>
        <Text style={{ fontSize: 14, color: C.sub, textAlign: 'center', marginTop: 4, marginBottom: 14 }}>
          {ko
            ? `${hist.length}문제 중 ${rightCount}개 정답${skipCount ? ` · 스킵 ${skipCount}회` : ''}${step.wrongOrSkip >= 4 ? ' (조기 종료)' : ''}`
            : `${rightCount} of ${hist.length} right${skipCount ? ` · ${skipCount} skipped` : ''}${step.wrongOrSkip >= 4 ? ' (early stop)' : ''}`}
        </Text>
        <Card style={{ marginHorizontal: 22, padding: 18, alignItems: 'center' }}>
          <TrackBadge exam={isExam} name={s.exam} nl={nl} />
          <Text style={{ fontSize: 29, fontWeight: '900', color: C.coralText, marginTop: 10 }}>{label}</Text>
          <View style={{ backgroundColor: '#EEF8F1', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, marginTop: 10 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.green }}>
              {ko ? `챕터 ${week}부터 시작 (반 단계 보수 배정)` : `Starting at Chapter ${week} (half-step conservative)`}
            </Text>
          </View>
          <Text style={{ fontSize: 13, color: C.sub, marginTop: 8, textAlign: 'center', lineHeight: 19 }}>
            {week > 1
              ? ko
                ? `이전 챕터 1~${week - 1}이 모두 자동 해금되어 언제든 복습할 수 있어요.`
                : `Earlier Chapters 1–${week - 1} are unlocked automatically for free review.`
              : ko
                ? '기초부터 탄탄하게 4분 첫 레슨으로 시작해요.'
                : 'Start rock-solid from Chapter 1 with a 4-minute session.'}
          </Text>
        </Card>
        {auth.enabled && !auth.session ? (
          <Pressable
            onPress={() => setSaveModalOpen(true)}
            style={{ marginHorizontal: 22, marginTop: 12, backgroundColor: '#FFF0F2', borderWidth: 1, borderColor: '#FFC8CF', borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center' }}
          >
            <Ionicons name="cloud-upload-outline" size={20} color={C.coralText} style={{ marginRight: 10 }} />
            <Text style={{ flex: 1, fontSize: 13, fontWeight: '700', color: C.coralText }}>
              {ko ? '방금 판정받은 레벨을 Firebase에 저장할까요?' : 'Save your placement result to Firebase?'}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={C.coralText} />
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }} />
        <Footer>
          <FlatCTA
            label={ko ? '지금 4분 첫 레슨 시작하기' : 'Start my 4-min first lesson'}
            onPress={() => {
              applyPlacement();
              nav.reset({ name: 'nodeSession', week, nodeIndex: 0, isFirstOnboardingLesson: true });
            }}
          />
          <Pressable
            onPress={() => {
              applyPlacement();
              nav.reset({ name: 'tabs', tab: 'learn' });
            }}
            style={{ alignItems: 'center', paddingTop: 10 }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: C.sub }}>
              {ko ? '홈 로드맵 먼저 보기' : 'View roadmap first'}
            </Text>
          </Pressable>
        </Footer>
        <SaveToFirebaseModal visible={saveModalOpen} onClose={() => setSaveModalOpen(false)} context="placement" />
      </View>
    );
  }

  const answer = (ok: boolean, skipped = false) => {
    setShowText(false);
    setHist([...hist, { band: step.band, idx: step.idx, ok, skipped }]);
  };
  const roman = (L.code === 'zh' || L.code === 'ja') && step.band <= 2;
  const safeR = roman && item ? safeQuizHint(item.r, L.code, opts.map((o) => o.g[nl]), !!item.wid) : undefined;

  return (
    <Screen>
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <RoundIcon name="close" size={34} onPress={nav.back} />
          <Progress value={Math.min(1, (hist.length + 1) / maxQ)} style={{ flex: 1, marginHorizontal: 12 }} />
          <View style={{ backgroundColor: '#FFF0EE', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText }}>
              {hist.length + 1}/{maxQ}
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <TrackBadge exam={isExam} name={s.exam} nl={nl} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ backgroundColor: '#EEF4FF', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
              <Text style={{ fontSize: 11.5, fontWeight: '800', color: '#2563EB' }}>Tier {step.band}</Text>
            </View>
            <View style={{ backgroundColor: step.wrongOrSkip >= 3 ? '#FFE4E6' : '#F4ECEA', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
              <Text style={{ fontSize: 11.5, fontWeight: '700', color: step.wrongOrSkip >= 3 ? '#DC2626' : C.sub }}>
                {ko ? `오답·스킵 ${step.wrongOrSkip}/4` : `Miss/Skip ${step.wrongOrSkip}/4`}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 22 }}>
        <Text style={{ fontSize: 15, color: C.text, marginBottom: 10, textAlign: 'center', fontWeight: '600' }}>
          {item!.listen ? (ko ? '듣고 뜻을 고르세요' : 'Listen and choose the meaning') : ko ? '뜻을 고르세요' : 'Choose the meaning'}
        </Text>
        <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
          {item!.listen ? (
            <>
              <BigRound icon="volume-high" onPress={() => say(item!.t, L.tts)} size={64} />
              <Pressable onPress={() => say(item!.t, L.tts, 0.7)} style={{ marginTop: 8 }}>
                <Text style={{ color: C.sub, fontSize: 13, fontWeight: '600' }}>🐢 0.7x {ko ? '느리게 듣기' : 'Slower'}</Text>
              </Pressable>
              {showText ? (
                <>
                  <Text style={{ fontSize: 22, fontWeight: '700', color: C.text, textAlign: 'center', marginTop: 8 }}>{item!.t}</Text>
                  {safeR ? <Text style={{ color: C.sub, marginTop: 4, textAlign: 'center' }}>{safeR}</Text> : null}
                </>
              ) : (
                <Pressable onPress={() => setShowText(true)} style={{ marginTop: 8 }}>
                  <Text style={{ color: C.coralText, fontWeight: '600' }}>{ko ? '글자 보기' : 'Show text'}</Text>
                </Pressable>
              )}
            </>
          ) : (
            <>
              <Text style={{ fontSize: 24, fontWeight: '700', color: C.text, textAlign: 'center' }} onPress={() => say(item!.t, L.tts)}>{item!.t}</Text>
              {safeR ? <Text style={{ color: C.sub, marginTop: 6, textAlign: 'center' }}>{safeR}</Text> : null}
            </>
          )}
        </Card>
        {opts.map((o, k) => (
          <Option key={`${hist.length}-${o.k}`} n={k + 1} title={o.g[nl]} onPress={() => answer(o.ok, false)} />
        ))}
        {/* Required Skip button to prevent random guessing */}
        <Pressable
          onPress={() => answer(false, true)}
          style={{
            marginTop: 8,
            paddingVertical: 13,
            borderRadius: 14,
            borderWidth: 1.5,
            borderColor: '#E5D5D0',
            backgroundColor: '#FFF9F7',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: C.sub, fontWeight: '800', fontSize: 14.5 }}>
            {ko ? '모르겠어요 (Skip)' : "I don't know (Skip)"}
          </Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

export { shuffle } from '../lib/shuffle';
export function pickOthers(w: number, n: number, total = 6) {
  return shuffle([...Array(total).keys()].filter((x) => x !== w)).slice(0, n);
}

const s2 = StyleSheet.create({
  goalT: { fontSize: 18, fontWeight: '600', color: C.text },
  goalS: { fontSize: 14, color: C.sub, marginTop: 3 },
});
