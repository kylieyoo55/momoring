import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Svg, { Path } from 'react-native-svg';
import { Linking, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useLayoutMode } from '../components/DeviceFrame';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LANGS, Lang, Note, STEP_NAMES, Unit, targetsFor, type TL } from '../content';
import { isOpen, useCourse } from '../course';
import { chapterOf, courseState, dayTitle, daysOfWeek, examTrackOf, hasExamMap, packOf } from '../daily';
import { HomeRoad, testTitle } from './Daily';
import { UnifiedNodeMap, nodeKindForIndex } from '../components/UnifiedNodeMap';
import { EnAlphaCard, enAlphaFirst } from './EnAlpha';
import { IdAlphaCard, idAlphaFirst } from './IdAlpha';
import { TrAlphaCard, trAlphaFirst } from './TrAlpha';
import { KanaCard, lettersFirst } from './Kana';
import { bandLabel, maxBand, startWeekFor } from '../placement';
import { buildChapters, chapterIndexOf } from '../hskChapters';
import { LANGUAGE_CHANGES_PER_MONTH, LANGUAGE_CHANGE_COOLDOWN_DAYS, canAccessMockTest, canAccessNode, canAccessParentReport, canAccessTrack, canChangeLanguage, planLabel, type CurriculumTrack, type PlanType, type PricingTier } from '../lib/accessControl';
import { EXAM_RULE_CONFIGS, examCodeForLang } from '../lib/examEngine';
import { CHAPTER_NODES, isNodeCompleted } from '../lib/nodeRoadmap';
import type { ExamMode } from '../lib/upgradeTypes';
import { courseKey } from '../store';
import { collection, getCountFromServer } from 'firebase/firestore';
import { signOut, useAuth } from '../lib/auth';
import { firestoreDb } from '../lib/firebase';
import { tr } from '../i18n';
import { readingOf } from '../readings';
import { DRAMA, hasDrama } from '../drama';
import { MOCK_TESTS_PER_LEVEL, MOCK_TEST_SIZE, mockLevelsFor, mockTestKey } from '../mockTests';
import { Tab, useNav } from '../nav';
import { playSfx } from '../sfx';
import { isPlaced, todayIdx, useCourseProgress, useDisplayName, useStore, useSubscription } from '../store';
import { C, shadow } from '../theme';
import { ExamArt, Flag, Stage } from '../art';
import { HomePanda, hasWaving } from '../components/HomePanda';
import { LevelAdjustModal } from '../components/LevelAdjustModal';
import { IMG } from '../images';
import { CTA, Card, ExamChip, Img, Mascot, Progress, RoundIcon, Screen, SpeakerBtn, Tap, ZhAnnotatedText, say, st } from '../ui';

/* ---------- bottom tabs ---------- */
export function TabBar({ tab }: { tab: Tab }) {
  const { s } = useStore();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const items: { k: Tab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { k: 'learn', label: 'Learn', icon: 'home' },
    { k: 'review', label: 'Review', icon: 'book' },
    ...(hasDrama(s.tl) ? [{ k: 'drama' as const, label: DRAMA[s.tl].name, icon: 'film' as const }] : []), // Chinese and Japanese
    { k: 'tryout', label: 'Tryout', icon: 'trophy' },
    { k: 'profile', label: 'Profile', icon: 'person' },
  ];
  return (
    <View style={{ backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.lineSoft, paddingBottom: Math.max(ins.bottom, 8) }}>
      <View style={{ flexDirection: 'row', width: '100%', maxWidth: 680, alignSelf: 'center' }}>
      {items.map((it) => {
        const on = it.k === tab;
        return (
          <Pressable key={it.k} onPress={() => nav.reset({ name: 'tabs', tab: it.k })} style={{ flex: 1, alignItems: 'center', paddingTop: 9 }}>
            <View style={{ position: 'absolute', top: 0, width: 44, height: 3, borderRadius: 2, backgroundColor: on ? C.coral : 'transparent' }} />
            <Ionicons name={it.icon} size={23} color={on ? C.coral : '#8E8A92'} />
            <Text style={{ fontSize: 11.5, marginTop: 3, color: on ? C.coral : '#8E8A92', fontWeight: on ? '600' : '400' }}>{it.label}</Text>
          </Pressable>
        );
      })}
      </View>
    </View>
  );
}

const HELLO_SHADOW = { textShadowColor: 'rgba(160,50,40,0.35)', textShadowRadius: 8 };
/** Font size that fits "name!" on one line (adjustsFontSizeToFit does nothing on the web). Latin letters are narrower than Hangul, kana and Chinese. */
const nameSize = (name: string, w: number) => Math.max(15, Math.min(32, Math.floor(w / ([...name].reduce((a, c) => a + (c.charCodeAt(0) < 0x1100 ? 0.72 : 1), 0) + 0.4))));
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const Avatar = ({ name }: { name: string }) => (
  <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: '#FCE2C4', alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ color: '#E0703C', fontWeight: '700', fontSize: 17 }}>{(name || 'K')[0].toUpperCase()}</Text>
  </View>
);

/* ---------- Learn tab: home dashboard ---------- */
export function HomeScreen() {
  const displayName = useDisplayName();
  const { sub, isAdmin, plan, trialActive, trialDaysLeft, bypassAdmin } = useSubscription();
  const [heroW, setHeroW] = useState(0);
  const [levelOpen, setLevelOpen] = useState(false);
  const { s, set } = useStore();
  const { cp, setCp, track } = useCourseProgress();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const { width: winW, isTablet } = useLayoutMode();
  const nl = s.nl ?? 'en';
  const { L, units, unit, u, ck, done } = useCourse();
  const nextUnit = units && u + 1 < units.length ? units[u + 1] : null;
  const t = todayIdx();
  const isExam = s.goal === 'exam';
  const exam = s.exam ?? L.exams[0].label;
  // Languages with a daily course show only that course card and its map.
  const hasDaily = !!packOf(s.tl);
  // The HSK and JLPT exam course is its own lesson track: jump straight into the lesson step, bypassing PathScreen.
  const hskHome = isExam && hasExamMap(s.tl) && !!unit;
  const startHsk = () => {
    const targetIdx = done >= 6 && nextUnit ? u + 1 : u;
    if (!canAccessNode(sub, targetIdx % 6, 'exam', isAdmin, Math.floor(targetIdx / 6))) {
      nav.push({ name: 'pricing', reason: 'next_lesson', recommended: plan === 'free' ? 'pro' : 'plus' });
      return;
    }
    if (done >= 6 && nextUnit) {
      set({ unit: { ...s.unit, [ck]: u + 1 } });
      nav.push({ name: 'lesson', step: 0 });
    } else {
      nav.push({ name: 'lesson', step: done >= 6 ? 0 : done });
    }
  };
  const week = s.weekXp;
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* hero */}
        <LinearGradient colors={[C.headerFrom, C.headerTo]} style={{ paddingTop: ins.top, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, overflow: 'hidden' }}>
          {hasWaving(L.code) ? (
            // Chinese and Japanese: the waving mascot stands on the right, the greeting has the left side to itself.
            <View onLayout={(e) => setHeroW(e.nativeEvent.layout.width)} style={{ width: '100%', height: isTablet ? 236 : 206 }}>
              {heroW > 0 ? <View style={{ position: 'absolute', right: isTablet ? 16 : 6, bottom: 0 }}><HomePanda tl={L.code} space={heroW} /></View> : null}
            </View>
          ) : (
            <Mascot k={L.img.home} width={Math.min(winW, 640)} bob={false} style={{ marginTop: L.img.home === 'zh_home_wide' ? -6 : -30 }} />
          )}
          <LinearGradient colors={['rgba(243,111,112,0)', 'rgba(243,111,112,0.55)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 45 }} />
          <View style={{ position: 'absolute', top: ins.top + 10, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: 16, paddingHorizontal: 11, paddingVertical: 5 }}>
              <Ionicons name="flame" size={15} color="#fff" />
              <Text style={{ color: '#fff', fontWeight: '700', marginLeft: 4, fontSize: 15 }}>{s.streak}</Text>
            </View>
            <Avatar name={displayName} />
          </View>
          {hasWaving(L.code) ? (
            <View pointerEvents="none" style={{ position: 'absolute', left: isTablet ? 28 : 20, bottom: isTablet ? 52 : 46, width: Math.max(0, heroW * (isTablet ? 0.5 : 0.42) - 16) }}>
              <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: '#fff', fontSize: nameSize(L.hello, heroW * (isTablet ? 0.5 : 0.42) - 16), fontWeight: '800', ...HELLO_SHADOW }}>{L.hello},</Text>
              <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: '#fff', fontSize: nameSize(displayName, heroW * (isTablet ? 0.5 : 0.42) - 16), fontWeight: '800', ...HELLO_SHADOW }}>{displayName}!</Text>
            </View>
          ) : (
            <Text style={{ position: 'absolute', left: 20, bottom: 54, color: '#fff', fontSize: 34, fontWeight: '800', ...HELLO_SHADOW }}>
              {L.hello}, {displayName}!
            </Text>
          )}
        </LinearGradient>

        {/* stats */}
        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: -16 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <Card style={{ flex: 1, marginRight: 5, padding: 12 }}>
              <Text style={{ fontWeight: '600', color: C.text, fontSize: 14.5 }}>🔥 {s.streak}-day streak</Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                {DAYS.map((d, i) => (
                  <View key={i} style={{ alignItems: 'center', marginRight: 8 }}>
                    <Text style={{ fontSize: 10.5, color: C.sub }}>{d}</Text>
                    <View style={{ width: 10, height: 10, borderRadius: 5, marginTop: 4, backgroundColor: i <= t && i > t - s.streak ? C.coral : C.dotOff }} />
                  </View>
                ))}
              </View>
            </Card>
            <Card style={{ flex: 1, marginLeft: 5, padding: 12 }}>
              <Text style={{ fontWeight: '600', color: C.text, fontSize: 14.5 }}>🎯 Daily Goal</Text>
              <Progress value={Math.min(1, week[t] / 100)} style={{ marginTop: 10 }} />
            </Card>
          </View>
        </View>

        {/* 7-day Reverse Trial badge banner (no credit card required) */}
        {trialActive ? (
          <Pressable onPress={() => nav.push({ name: 'pricing', reason: 'upgrade', recommended: 'pro' })} style={{ marginHorizontal: 16, marginTop: 12 }}>
            <View style={{ backgroundColor: trialDaysLeft <= 2 ? '#FFE0E5' : '#FFF0F2', borderWidth: 1, borderColor: trialDaysLeft <= 2 ? '#FF9AA6' : '#FFD1D7', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 16, marginRight: 8 }}>🎁</Text>
              <Text style={{ flex: 1, fontSize: 12.5, fontWeight: '800', color: '#E24A63', lineHeight: 17 }}>
                {nl === 'ko'
                  ? trialDaysLeft <= 2
                    ? `무료 체험 종료 임박 (D-${trialDaysLeft}) · 지금 플랜을 선택해 흐름을 이어가세요`
                    : `Pro 무료 체험 D-${trialDaysLeft} · 카드 등록 없이 전체 체험 중`
                  : trialDaysLeft <= 2
                    ? `Trial ending soon (D-${trialDaysLeft}) · Choose a plan to keep your momentum`
                    : `Pro Free Trial D-${trialDaysLeft} · Full access, no card required`}
              </Text>
              <Ionicons name="chevron-forward" size={16} color="#E24A63" />
            </View>
          </Pressable>
        ) : null}

        {/* today's lesson: the older single course, only for languages without the daily course */}
        {!hasDaily ? <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16 }}>
          <Card style={{ width: 300, padding: 18, marginRight: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: C.text }}>Today&apos;s Lesson • {lessonLabel(unit)}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              <View style={{ backgroundColor: isExam ? '#EDE5FB' : C.coralSoft, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: isExam ? '#7A55D4' : C.coralText }}>{isExam ? `Exam Prep · ${exam}` : 'Speak with Locals'}</Text>
              </View>
              <Pressable onPress={() => setLevelOpen(true)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: C.coralText, marginRight: 3 }}>{cp.placementLabel ?? (nl === 'ko' ? '레벨 변경' : 'Level')}</Text>
                <Ionicons name="swap-horizontal" size={12} color={C.coralText} />
              </Pressable>
            </View>
            <Text style={{ fontSize: 28, fontWeight: '800', color: C.text, marginTop: 8 }}>{L.chapterTitle}</Text>
            <Text style={{ fontSize: 19, fontWeight: '600', color: C.text, marginTop: 2 }}>{unit ? unit.title[nl] : nl === 'ko' ? '카페에서 주문하기' : 'At the Café'}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 14 }}>
              <Progress value={done / 6} style={{ flex: 1 }} />
              <Text style={{ marginLeft: 8, color: C.sub, fontSize: 12.5 }}>{done}/6</Text>
            </View>
            <CTA label={done ? 'Continue Learning' : 'Start Learning'} icon="play" onPress={() => nav.push({ name: 'lesson', step: done >= 6 ? 0 : done })} />
          </Card>
          {nextUnit && (bypassAdmin || !units || isOpen(units, u + 1, ck, s, false)) ? (
            <Card style={{ width: 300, padding: 18 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: C.coralText }}>Next • {lessonLabel(nextUnit)}</Text>
              <Text style={{ fontSize: 24, fontWeight: '800', color: C.text, marginTop: 8 }}>{nextUnit.chapterTitle}</Text>
              <Text style={{ fontSize: 15, color: C.sub, marginTop: 6 }}>{nextUnit.title[nl]}</Text>
            </Card>
          ) : (
            <Card style={{ width: 300, padding: 18, opacity: 0.75 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: C.coralText }}>Next • {nl === 'ko' ? '다음 챕터' : 'Next chapter'}</Text>
              <Text style={{ fontSize: 24, fontWeight: '800', color: C.text, marginTop: 8 }}>🔒</Text>
              <Text style={{ fontSize: 15, color: C.sub, marginTop: 6 }}>{nl === 'ko' ? '이전 챕터를 마치면 열려요' : 'Unlocks after finishing the previous chapter'}</Text>
            </Card>
          )}
        </ScrollView> : null}

        {/* daily course (104 weeks, src/daily.ts) + 3-day placement check */}
        {(() => {
          const pk = packOf(s.tl);
          const ko = nl === 'ko';
          const band = cp.placementBand ?? 0;
          const avg = cp.calib.length >= 3 ? cp.calib.slice(0, 3).reduce((a, b) => a + b, 0) / 3 : null;
          const up = avg !== null && avg >= 90 && band < maxBand(L.code, s.goal === 'exam' ? 'exam' : 'conversation'), down = avg !== null && avg < 60 && band > 0;
          const check = cp.placementBand !== null && (up || down) && !cp.calibAsked ? (
            <Card style={{ marginHorizontal: 16, marginTop: 14, marginBottom: 0, padding: 16 }}>
              <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text }}>
                {ko ? (up ? `첫 3일 평균 ${Math.round(avg!)}%! 한 단계 앞으로 갈까요?` : `첫 3일 평균 ${Math.round(avg!)}%. 한 단계 쉬운 곳에서 할까요?`) : up ? `First 3 days: ${Math.round(avg!)}%. Move up a level?` : `First 3 days: ${Math.round(avg!)}%. Step down a level?`}
              </Text>
              <Text style={{ fontSize: 13, color: C.sub, marginTop: 4 }}>{bandLabel(L.code, band, nl, s.goal === 'exam' ? 'exam' : 'conversation')} → {bandLabel(L.code, up ? band + 1 : band - 1, nl, s.goal === 'exam' ? 'exam' : 'conversation')}</Text>
              <View style={{ flexDirection: 'row', marginTop: 12 }}>
                <Pressable onPress={() => { const nb = up ? band + 1 : band - 1; setCp({ placementBand: nb, placementLabel: bandLabel(L.code, nb, nl, s.goal === 'exam' ? 'exam' : 'conversation'), startWeek: startWeekFor(L.code, nb), calibAsked: true }); }} style={{ backgroundColor: C.coral, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9, marginRight: 8 }}>
                  <Text style={{ color: '#fff', fontWeight: '700' }}>{ko ? '네, 바꿀래요' : 'Yes, change'}</Text>
                </Pressable>
                <Pressable onPress={() => setCp({ calibAsked: true })} style={{ borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9, borderWidth: 1.5, borderColor: C.line }}>
                  <Text style={{ color: C.text, fontWeight: '600' }}>{ko ? '그대로 할래요' : 'Keep it'}</Text>
                </Pressable>
              </View>
            </Card>
          ) : null;
          if (!pk) return check;
          const kanaFirst = lettersFirst(s);
          const alphaFirst = idAlphaFirst(s);
          const trFirst = trAlphaFirst(s);
          const enFirst = enAlphaFirst(s);
          const introFirst = kanaFirst || alphaFirst || trFirst || enFirst;
          const cs = courseState(pk, cp.dayDone, cp.startWeek, cp.skipTo, cp.testsPassed, bypassAdmin);
          const nx = cs.next;
          const wd = nx ? daysOfWeek(pk, nx.week).filter((d) => cs.doneSet.has(d.id)).length : 6;
          return (
            <>
              {check}
              {kanaFirst ? (
                <KanaCard />
              ) : alphaFirst ? (
                <IdAlphaCard />
              ) : trFirst ? (
                <TrAlphaCard />
              ) : enFirst ? (
                <EnAlphaCard />
              ) : (
                <Card style={{ marginHorizontal: 16, marginTop: 14, padding: 14 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }} numberOfLines={1}>{ko ? (track === 'exam' ? `${hasExamMap(s.tl) ? examTrackOf(s.tl, s.exam).name : exam} 준비 코스` : '일상회화 코스') : (track === 'exam' ? `${hasExamMap(s.tl) ? examTrackOf(s.tl, s.exam).name : exam} prep course` : 'Conversation course')}</Text>
                      <Text style={{ fontSize: 14, color: C.sub, marginTop: 2 }} numberOfLines={1}>{hskHome ? `${lessonLabel(unit)} · ${unit!.title[nl]}` : nx ? (() => { const ch = chapterOf(pk, nx.id, nl), dt = dayTitle(nx, nl); return ch && ch !== dt ? `${ch} · ${dt}` : dt || ch; })() : ko ? '열린 단원을 복습해요' : 'Review the units you have opened'}</Text>
                    </View>
                    <Pressable onPress={() => setLevelOpen(true)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4, marginLeft: 8 }}>
                      <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 12, marginRight: 3 }}>{cp.placementLabel ?? (ko ? '레벨 변경' : 'Level')}</Text>
                      <Ionicons name="swap-horizontal" size={12} color={C.coralText} />
                    </Pressable>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 10 }}>
                    <Progress value={hskHome ? done / 6 : wd / 6} style={{ flex: 1 }} />
                    <Text style={{ marginLeft: 8, color: C.sub, fontSize: 12.5 }}>{hskHome ? `${done}/6` : `${wd}/6`}</Text>
                  </View>
                  {cp.placementBand === null ? (
                    <Pressable onPress={() => nav.push({ name: isExam ? 'levelTest' : 'level' })} style={{ alignItems: 'center', marginBottom: 10 }}>
                      <Text style={{ color: C.text, fontWeight: '600', fontSize: 13.5 }}>{ko ? '이 코스 레벨을 아직 안 정했어요 · 레벨 정하기 →' : 'Level not set for this course yet · Set level →'}</Text>
                    </Pressable>
                  ) : null}
                  {hskHome ? (
                    <CTA label={ko ? '오늘 공부 시작' : "Start today's study"} icon="play" onPress={startHsk} />
                  ) : cs.gate ? (
                    <CTA label={ko ? `시험 보기 · ${testTitle(cs.gate, s.tl!, nl, track === 'exam' ? 'exam' : 'conversation')}` : `Take the test · ${testTitle(cs.gate, s.tl!, nl, track === 'exam' ? 'exam' : 'conversation')}`} icon="school" onPress={() => nav.push({ name: 'dailyTest', id: cs.gate!.id })} />
                  ) : (
                    <CTA label={ko ? '오늘 공부 시작' : "Start today's study"} icon="play" onPress={() => {
                      const curTrack: CurriculumTrack = track === 'exam' ? 'exam' : 'general';
                      const targetWeek = nx?.week ?? cp.startWeek ?? 1;
                      const ckNow = courseKey(L.code, s.goal, s.exam);
                      const firstOpenNode = CHAPTER_NODES.findIndex((spec) => !isNodeCompleted(s.nodeSessions, ckNow, targetWeek, spec.index));
                      const targetNode = firstOpenNode >= 0 ? firstOpenNode : 0;
                      if (!canAccessNode(sub, targetNode, curTrack, isAdmin, Math.max(0, targetWeek - 1), Math.max(0, (cp.startWeek ?? 1) - 1))) {
                        nav.push({ name: 'pricing', reason: 'next_lesson', recommended: plan === 'free' ? 'pro' : 'plus' });
                        return;
                      }
                      nav.push({ name: 'nodeSession', week: targetWeek, nodeIndex: targetNode });
                    }} />
                  )}
                </Card>
              )}
              <View style={{ marginTop: 4 }}>
                <HomeRoad p={pk} st={cs} nl={nl} kanaFirst={introFirst} />
              </View>
            </>
          );
        })()}

        {/* the older lesson path stays reachable for languages with the daily course */}
        {/* the old lesson path is hidden on home for daily-course languages; its route still exists */}

        {/* switch course: conversation <-> exam prep */}
        <Tap onPress={() => {
          const targetTrack: CurriculumTrack = isExam ? 'general' : 'exam';
          if (!canAccessTrack(sub, targetTrack, isAdmin)) {
            nav.push({ name: 'pricing', reason: 'track', recommended: 'plus' });
            return;
          }
          if (isExam) set({ goal: 'speak' });
          else if (L.exams.length > 1) { set({ goal: 'exam' }); nav.push({ name: 'exam' }); }
          else set({ goal: 'exam', exam });
        }} style={{ marginHorizontal: 16, marginTop: 26 }}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 14, paddingVertical: 12 }}>
            <View style={{ width: 104, height: 70, marginLeft: 6 }}>
              <Mascot k={isExam ? L.img.wave : L.img.peek} width={isExam ? 96 : 92} style={{ position: 'absolute', left: 4, bottom: -12 }} />
              {!isExam ? <Img k="prop_cap" width={46} style={{ position: 'absolute', left: 26, top: -30, transform: [{ rotate: '-8deg' }] }} /> : null}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12.5, color: C.sub }}>{nl === 'ko' ? '코스 바꾸기' : 'Switch course'}</Text>
              <Text style={{ fontSize: 17, fontWeight: '700', color: C.text, marginTop: 2 }}>{isExam ? 'Speak with Locals' : `Exam Prep${tr('examPrep', nl)}`}</Text>
              {isExam ? (
                <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 3 }}>{tr('speakLocals', nl)}</Text>
              ) : (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  <Text style={{ fontSize: 12.5, color: C.sub }}>{nl === 'ko' ? '시험 종류를 골라요' : 'Choose your exam'}</Text>
                </View>
              )}
            </View>
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.coralSoft, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="swap-horizontal" size={20} color={C.coral} />
            </View>
          </Card>
        </Tap>
      </ScrollView>
      <LevelAdjustModal visible={levelOpen} onClose={() => setLevelOpen(false)} />
      <TabBar tab="learn" />
    </View>
  );
}

/* ---------- Chapter learning path ---------- */
export function PathScreen() {
  const displayName = useDisplayName();
  const { s } = useStore();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const nl = s.nl ?? 'en';
  const { L, units, unit, u, ck, done } = useCourse();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[C.headerFrom, C.headerTo]} style={{ paddingTop: ins.top + 8, height: ins.top + 120, paddingHorizontal: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <RoundIcon name="chevron-back" size={36} color={C.coral} onPress={nav.back} />
            <View style={{ flex: 1 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 6, marginRight: 10 }}>
              <Ionicons name="flame" size={15} color={C.orange} />
              <Text style={{ marginLeft: 4, color: '#9A5A2B', fontWeight: '500' }}>{s.streak}-day streak</Text>
            </View>
            <Avatar name={displayName} />
          </View>
        </LinearGradient>
        <Card style={{ marginHorizontal: 16, marginTop: -40, flexDirection: 'row', alignItems: 'flex-end', paddingBottom: 14 }}>
          <View style={{ width: 120, height: 92, marginRight: 4 }}>
            <Mascot k={L.img.wave} width={L.code === 'ja' ? 106 : 128} style={{ position: 'absolute', left: -2, bottom: -14 }} />
          </View>
          <View style={{ flex: 1, paddingRight: 14, paddingTop: 14 }}>
            <Text style={{ color: C.coralText, fontSize: 14.5 }}>{unit ? unit.title[nl] : lessonLabel(unit)}</Text>
            <Text style={{ fontSize: 20, fontWeight: '700', color: C.text, marginTop: 2 }}>{L.chapterTitle}</Text>
            {readingOf(L.code, L.chapterTitle) ? <Text style={{ fontSize: 13, color: C.sub }}>{readingOf(L.code, L.chapterTitle)}</Text> : null}
            {unit ? <Text style={{ fontSize: 13, color: C.sub }}>{unit.title[nl]}</Text> : L.code !== 'en' ? <Text style={{ fontSize: 13, color: C.sub }}>{nl === 'ko' ? '카페에서 주문하기' : 'Ordering at a Café!'}</Text> : null}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
              <Progress value={done / 6} style={{ flex: 1 }} />
              <Text style={{ marginLeft: 8, color: C.sub, fontSize: 12.5 }}>{done}/6</Text>
            </View>
          </View>
        </Card>

        {units ? <LessonPicker units={units} u={u} ck={ck} /> : null}
        {unit?.soon ? (
          <Card style={{ marginHorizontal: 16, marginTop: 14, padding: 22, alignItems: 'center' }}>
            <Ionicons name="construct-outline" size={30} color={C.coral} />
            <Text style={{ fontSize: 17, fontWeight: '700', color: C.text, marginTop: 8 }}>{nl === 'ko' ? '준비 중인 레슨이에요' : 'This lesson is coming soon'}</Text>
            <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 4, textAlign: 'center' }}>{unit.title[nl]}</Text>
          </Card>
        ) : (
          <>
            <PathMap key={u} done={done} sub={L.stepSub} onOpen={(i) => nav.push({ name: 'lesson', step: i })} />
            {L.notes?.length ? <Notes notes={L.notes} /> : null}
          </>
        )}
      </ScrollView>
      <TabBar tab="learn" />
    </View>
  );
}

/* ---------- winding learning path: unified 6-node map ---------- */
function PathMap({ done, sub, onOpen }: { done: number; sub: string[] | null; onOpen: (i: number) => void }) {
  const { isAdmin } = useAuth();
  const { s } = useStore();
  const nl = s.nl ?? 'en';
  const nodes = STEP_NAMES.map((name, i) => {
    const isDone = i < done;
    const current = i === done;
    const locked = i > done && !isAdmin;
    const spec = CHAPTER_NODES[i % CHAPTER_NODES.length];
    return {
      id: `path-${i}`,
      index: i,
      kind: nodeKindForIndex(i),
      icon: spec.icon,
      title: name,
      subtitle: sub?.[i],
      completedSegments: isDone ? spec.sessions : 0,
      totalSegments: spec.sessions,
      isCurrent: current,
      isDone,
      isLocked: locked,
      onPress: locked ? undefined : () => onOpen(i),
    };
  });
  return (
    <View style={{ marginTop: 18 }}>
      <UnifiedNodeMap tl={s.tl} nodes={nodes} nl={nl} />
    </View>
  );
}

/* ---------- course lessons (e.g. Chinese General / HSK 1) ---------- */
const lessonLabel = (unit: Unit | null) => (unit ? unit.label : 'Chapter 1');

const CARD = 158; // lesson card width + its side margins

/* Exam track roadmap: chapters of 10 lessons per HSK level. Tap a chapter to jump to its first lesson. */
function ChapterStrip({ units, u, ck }: { units: Unit[]; u: number; ck: string }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s, set } = useStore();
  const chapters = useMemo(() => buildChapters(units), [units]);
  const cur = chapterIndexOf(chapters, u);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 14, gap: 8 }} style={{ marginTop: 12 }}>
      {chapters.map((c, ci) => {
        let done = 0;
        for (let i = c.start; i < c.end; i++) if ((s.progress[`${ck}.${units[i].id}`] ?? 0) >= 6) done++;
        const open = isOpen(units, c.start, ck, s, isAdmin);
        const on = ci === cur;
        return (
          <Tap key={c.key} onPress={() => { if (open) set({ unit: { ...s.unit, [ck]: c.start } }); }}>
            <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, backgroundColor: on ? C.coral : '#fff', borderWidth: 1, borderColor: on ? C.coral : C.line, opacity: open ? 1 : 0.5, ...shadow }}>
              <Text style={{ fontSize: 13, fontWeight: '700', color: on ? '#fff' : C.text }}>{!open && !isAdmin ? '🔒 잠긴 챕터' : c.title}</Text>
              <Text style={{ fontSize: 11, color: on ? '#FFEDE8' : C.sub, marginTop: 2 }}>{done}/{c.end - c.start}{open ? '' : ' 🔒'}</Text>
            </View>
          </Tap>
        );
      })}
    </ScrollView>
  );
}

function LessonPicker({ units, u, ck }: { units: Unit[]; u: number; ck: string }) {
  const { isAdmin } = useAuth(); // admins can open everything
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const prefix = ck + '.';
  const [ask, setAsk] = useState<number | null>(null); // locked lesson waiting for a skip test
  // Scrolling: swipe on phones; on a computer also the mouse wheel and the ◀ ▶ buttons.
  const ref = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [scrollX, setScrollX] = useState(0);
  const [view, setView] = useState(0);
  const [content, setContent] = useState(0);
  const scrollTo = (to: number) => ref.current?.scrollTo({ x: Math.max(0, Math.min(to, content - view)), animated: true });
  useEffect(() => { // show the current lesson when the list opens
    if (view) ref.current?.scrollTo({ x: Math.max(0, u * CARD - view / 2 + CARD / 2), animated: false });
  }, [view, u]);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const node = (ref.current as unknown as { getScrollableNode?: () => HTMLElement } | null)?.getScrollableNode?.();
    if (!node) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // already a sideways scroll (trackpad)
      const max = node.scrollWidth - node.clientWidth;
      if ((e.deltaY < 0 && node.scrollLeft <= 0) || (e.deltaY > 0 && node.scrollLeft >= max)) return; // at an end: let the page scroll
      node.scrollLeft += e.deltaY;
      e.preventDefault();
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, []);
  const arrow = (dir: -1 | 1) => (
    <Pressable onPress={() => scrollTo(scrollX + dir * view * 0.8)} style={{ position: 'absolute', top: 0, bottom: 0, [dir < 0 ? 'left' : 'right']: 2, justifyContent: 'center' }}>
      <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadow }}>
        <Ionicons name={dir < 0 ? 'chevron-back' : 'chevron-forward'} size={18} color={C.coralText} />
      </View>
    </Pressable>
  );
  return (
    <View style={{ marginTop: 16 }}>
      <Text style={{ marginHorizontal: 18, fontSize: 15, fontWeight: '700', color: C.text }}>{tr('lessons', nl)}{isAdmin ? <Text style={{ fontWeight: '400', color: C.sub }}> · {units.length}</Text> : null}</Text>
      {ck === 'zh.exam' ? <ChapterStrip units={units} u={u} ck={ck} /> : null}
      <View>
      <ScrollView
        ref={ref}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={32}
        onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
        onLayout={(e) => setView(e.nativeEvent.layout.width)}
        onContentSizeChange={(w) => setContent(w)}
        contentContainerStyle={{ paddingHorizontal: 14, paddingVertical: 10 }}
      >
        {units.map((x, i) => {
          const on = i === u;
          const finished = (s.progress[prefix + x.id] ?? 0) >= 6;
          const locked = !isOpen(units, i, ck, s, isAdmin);
          return (
            <Tap key={i} onPress={() => (locked ? setAsk(i) : (setAsk(null), set({ unit: { ...s.unit, [ck]: i } })))} style={{ marginHorizontal: 4 }}>
              <View style={{ width: 150, padding: 12, borderRadius: 16, backgroundColor: on ? C.coral : '#fff', borderWidth: 1, borderColor: on ? C.coral : ask === i ? C.coralText : C.line, opacity: (x.soon || locked) && !on ? 0.6 : 1, ...shadow }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: on ? '#fff' : C.coralText }}>{lessonLabel(x)}</Text>
                  {finished ? <Ionicons name="checkmark-circle" size={16} color={on ? '#fff' : C.green} /> : null}
                  {locked ? <Ionicons name="lock-closed" size={14} color={C.muted} /> : x.soon ? <Ionicons name="time-outline" size={15} color={on ? '#fff' : C.muted} /> : null}
                </View>
                <Text numberOfLines={1} style={{ fontSize: 17, fontWeight: '800', color: on ? '#fff' : locked && !isAdmin ? C.sub : C.text, marginTop: 4 }}>{locked && !isAdmin ? (nl === 'ko' ? '🔒 잠긴 레슨' : '🔒 Locked') : x.chapterTitle}</Text>
                {!(locked && !isAdmin) && /^(zh|ja)/.test(ck) ? <Text numberOfLines={1} style={{ fontSize: 11.5, color: on ? '#FFEDE8' : C.sub }}>{readingOf(s.tl, x.chapterTitle)}</Text> : null}
                <Text numberOfLines={2} style={{ fontSize: 12, color: on ? '#FFEDE8' : C.sub, marginTop: 2 }}>{locked && !isAdmin ? (nl === 'ko' ? '점프 시험으로 열기' : 'Pass jump test') : x.title[nl]}</Text>
              </View>
            </Tap>
          );
        })}
      </ScrollView>
      {scrollX > 4 ? arrow(-1) : null}
      {scrollX < content - view - 4 ? arrow(1) : null}
      </View>
      {ask !== null ? (
        <Card style={{ marginHorizontal: 16, padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>🔒 {tr('skipTitle', nl)} · {lessonLabel(units[ask])}</Text>
            <RoundIcon name="close" size={28} onPress={() => setAsk(null)} />
          </View>
          <Text style={{ fontSize: 14, color: C.sub, marginTop: 6, lineHeight: 20 }}>{tr('skipBody', nl)}</Text>
          <CTA label={tr('skipStart', nl)} style={{ marginTop: 12 }} onPress={() => { const t = ask; setAsk(null); nav.push({ name: 'lesson', step: 5, mode: 'skip', target: t }); }} />
        </Card>
      ) : null}
    </View>
  );
}

function Notes({ notes }: { notes: Note[] }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en';
  const showPy = s.tl === 'zh' && s.showHintsDefault !== false;
  return (
    <Card style={{ marginHorizontal: 16, marginTop: 8, padding: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>📒 {tr('lessonNotes', nl)}</Text>
      {notes.map((n, k) => (
        <View key={k} style={{ marginTop: 12 }}>
          <ZhAnnotatedText text={n.h[nl]} showPinyin={showPy} style={{ fontSize: 13, fontWeight: '700', color: C.coralText, marginBottom: 4 }} pinyinStyle={{ fontSize: 11.5 }} />
          {n.items.map((it, j) => (
            <View key={j} style={{ paddingVertical: 5, borderTopWidth: j ? 1 : 0, borderTopColor: C.lineSoft }}>
              <ZhAnnotatedText text={it.t} showPinyin={showPy} style={{ fontSize: 15.5, fontWeight: '600', color: C.text }} pinyinStyle={{ fontSize: 13 }} />
              <ZhAnnotatedText text={it.m[nl]} showPinyin={showPy} style={{ fontSize: 12.5, color: C.sub, marginTop: 1 }} pinyinStyle={{ fontSize: 11.5 }} />
            </View>
          ))}
        </View>
      ))}
    </Card>
  );
}

/* ---------- Review tab (spaced repetition queue) ---------- */
export function ReviewScreen() {
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const { L, missed, done } = useCourse();
  const learned = done > 0;
  return (
    <Screen style={{ paddingBottom: 0 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
        <Text style={[st.h1, { textAlign: 'left' }]}>Review</Text>
        <Text style={[st.h1sub, { textAlign: 'left' }]}>{tr('reviewSub', nl)}</Text>
        <Card style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' }}>
          <Mascot k={L.img.wave} width={130} />
          <View style={{ flex: 1, padding: 12 }}>
            <Text style={{ fontSize: 30, fontWeight: '800', color: C.coralText }}>{missed.length}</Text>
            <Text style={{ color: C.sub }}>{nl === 'ko' ? '복습할 단어' : 'words to review'}</Text>
          </View>
        </Card>
        {missed.length === 0 ? (
          <Card style={{ marginTop: 14, padding: 16 }}><Text style={{ color: C.sub, lineHeight: 20 }}>{tr('reviewEmpty', nl)}</Text></Card>
        ) : (
          <View style={{ marginTop: 14 }}>
            {missed.map((w) => <WordRow key={w} L={L} w={w} />)}
            <CTA label={tr('startReview', nl)} onPress={() => nav.push({ name: 'lesson', step: 1, mode: 'review' })} style={{ marginTop: 6 }} />
          </View>
        )}
        {learned ? (
          <>
            <Text style={{ fontSize: 17, fontWeight: '700', color: C.text, marginTop: 22, marginBottom: 10 }}>{tr('allWords', nl)}</Text>
            {L.words.map((_, w) => <WordRow key={w} L={L} w={w} />)}
          </>
        ) : null}
      </ScrollView>
      <TabBar tab="review" />
    </Screen>
  );
}

function WordRow({ L, w }: { L: Lang; w: number }) {
  const { s } = useStore();
  const W = L.words[w];
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 10 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{W.t}</Text>
        <Text style={{ fontSize: 13, color: C.sub, marginTop: 2 }}>{W.r ? `${W.r} · ` : ''}{W.m[s.nl ?? 'en']}</Text>
      </View>
      <SpeakerBtn onPress={() => say(W.t, L.tts)} size={34} />
    </Card>
  );
}

/* ---------- Tryout tab (Real 5-Exam Mock Test Engine: Full & Half + Exam-Hall Mode) ---------- */
export function TryoutScreen() {
  const { s, set } = useStore();
  const { sub, isAdmin, plan } = useSubscription();
  const { cp } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const { L, units } = useCourse();
  const activeExam = s.exam ?? L.exams[0]?.label ?? null;
  const examCode = examCodeForLang(s.tl, activeExam);
  const examRule = EXAM_RULE_CONFIGS[examCode];
  const { levels } = useMemo(() => mockLevelsFor(s.tl, units, activeExam), [s.tl, units, activeExam]);
  const defaultIdx = Math.max(0, Math.min((cp.placementBand ?? 1) - 1, Math.max(0, levels.length - 1)));
  const [selLevel, setSelLevel] = useState(defaultIdx);
  const [mockMode, setMockMode] = useState<ExamMode>('half');
  const safeLevel = Math.max(0, Math.min(selLevel, Math.max(0, levels.length - 1)));
  const activeLv = levels[safeLevel];
  const mockDone = s.mockDone ?? {};
  const sets = useMemo(() => Array.from({ length: MOCK_TESTS_PER_LEVEL }, (_, k) => k + 1), []);
  const doneCount = sets.filter((n) => mockDone[`${mockTestKey(s.tl, safeLevel, n, activeExam)}:${mockMode}`] !== undefined || mockDone[mockTestKey(s.tl, safeLevel, n, activeExam)] !== undefined).length;
  const totalQ = examRule.sections.reduce((acc, sec) => acc + (mockMode === 'full' ? sec.questionCountFull : sec.questionCountHalf), 0);
  const totalMin = Math.round(examRule.sections.reduce((acc, sec) => acc + (mockMode === 'full' ? sec.durationSecFull : sec.durationSecHalf), 0) / 60);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
        <Text style={[st.h1, { textAlign: 'left' }]}>Mock Test</Text>
        <Text style={[st.h1sub, { textAlign: 'left' }]}>
          {ko ? '실전 시험장 모드 (화이트/네이비 시험지 · OMR · 영역별 타이머)' : 'Real Exam-Hall Mode (White/Navy Sheet · OMR · Section Timers)'}
        </Text>

        {/* Official Exam Rule Summary Card (Deep Navy Accent) */}
        <View style={{ backgroundColor: '#0F2140', borderRadius: 20, padding: 18, marginTop: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ backgroundColor: '#1E3A63', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 }}>
              <Text style={{ color: '#93C5FD', fontSize: 11.5, fontWeight: '800' }}>{examCode} OFFICIAL SPEC</Text>
            </View>
            <Text style={{ color: '#CBD5E1', fontSize: 12, fontWeight: '700' }}>
              {totalQ}{ko ? '문항' : ' Qs'} · ~{totalMin}{ko ? '분' : ' min'}
            </Text>
          </View>
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '900', marginTop: 10 }}>
            {ko ? examRule.titleKo : examRule.titleEn}
          </Text>
          <Text style={{ color: '#CBD5E1', fontSize: 12.5, lineHeight: 19, marginTop: 5 }}>
            {ko ? examRule.badgeNoteKo : examRule.badgeNoteEn}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10, gap: 6 }}>
            {L.exams.map((e) => (
              <Pressable key={e.label} onPress={() => { set({ exam: e.label }); setSelLevel(0); }}>
                <ExamChip label={e.label} color={e.color} active={activeExam === e.label} />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Full vs Half (20~30min mini) Mode Selector */}
        <View style={{ flexDirection: 'row', backgroundColor: '#EFE6E3', borderRadius: 14, padding: 4, marginTop: 14 }}>
          {(['half', 'full'] as ExamMode[]).map((m) => {
            const on = mockMode === m;
            return (
              <Pressable
                key={m}
                onPress={() => setMockMode(m)}
                style={{ flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center', backgroundColor: on ? '#0F2140' : 'transparent' }}
              >
                <Text style={{ fontSize: 13.5, fontWeight: '800', color: on ? '#fff' : C.sub }}>
                  {m === 'half' ? (ko ? '⚡ Half 모의고사 (20~30분)' : '⚡ Half Mock (20–30m)') : (ko ? '🏛️ Full 실전 모의고사' : '🏛️ Full Real Exam')}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Resume in-progress exam saved in Firestore */}
        {s.mockInProgress ? (
          <Pressable
            onPress={() => nav.push({ name: 'mockExam', levelIndex: safeLevel, setNum: 1, mode: mockMode })}
            style={{ marginTop: 12, backgroundColor: '#EFF6FF', borderWidth: 1.5, borderColor: '#93C5FD', borderRadius: 14, padding: 13, flexDirection: 'row', alignItems: 'center' }}
          >
            <Ionicons name="cloud-done-outline" size={20} color="#1D4ED8" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13.5, fontWeight: '800', color: '#0F2140' }}>
                {ko ? '임시 저장된 모의고사 이어풀기' : 'Resume saved mock exam'}
              </Text>
              <Text style={{ fontSize: 11.5, color: '#475569', marginTop: 2 }}>
                {ko ? `답안 ${Object.keys(s.mockInProgress.answers).length}개 저장됨 (Firestore 동기화)` : `${Object.keys(s.mockInProgress.answers).length} answers saved in Firestore`}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#1D4ED8" />
          </Pressable>
        ) : null}

        {/* Level selector pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }} contentContainerStyle={{ gap: 8, paddingVertical: 2 }}>
          {levels.map((lv, idx) => {
            const on = idx === safeLevel;
            const lvDone = sets.filter((n) => mockDone[`${mockTestKey(s.tl, idx, n, activeExam)}:${mockMode}`] !== undefined).length;
            return (
              <Pressable key={lv.label} onPress={() => setSelLevel(idx)}
                style={{ paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: on ? '#0F2140' : '#fff', borderWidth: 1.5, borderColor: on ? '#0F2140' : C.line }}>
                <Text style={{ fontSize: 13.5, fontWeight: '700', color: on ? '#fff' : C.text }}>
                  {lv.label}{lvDone > 0 ? ` (${lvDone}/${MOCK_TESTS_PER_LEVEL})` : ''}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, marginBottom: 4, paddingHorizontal: 2 }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: C.text }}>
            {activeLv?.label ?? 'Level 1'} · {mockMode === 'full' ? 'Full' : 'Half'} ({MOCK_TESTS_PER_LEVEL}{ko ? '회' : ' sets'})
          </Text>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: '#0F2140' }}>
            {doneCount}/{MOCK_TESTS_PER_LEVEL} {ko ? '완료' : 'done'}
          </Text>
        </View>

        {sets.map((num) => {
          const mockOk = canAccessMockTest(sub, num, isAdmin, mockMode);
          const score = mockDone[`${mockTestKey(s.tl, safeLevel, num, activeExam)}:${mockMode}`] ?? mockDone[mockTestKey(s.tl, safeLevel, num, activeExam)];
          const passed = score !== undefined && score >= examRule.passScorePct;
          return (
            <Pressable
              key={num}
              onPress={() =>
                mockOk
                  ? nav.push({ name: 'mockExam', levelIndex: safeLevel, setNum: num, mode: mockMode })
                  : nav.push({ name: 'pricing', reason: 'mock', recommended: plan === 'pro' ? 'plus' : 'pro' })
              }
            >
              <Card style={{ marginTop: 10, padding: 14, flexDirection: 'row', alignItems: 'center', opacity: mockOk ? 1 : 0.72 }}>
                <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: !mockOk ? '#FFE8EB' : passed ? C.greenBg : '#E8EEF7', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  {!mockOk ? <Ionicons name="lock-closed" size={20} color="#E24A63" /> : passed ? <Ionicons name="checkmark-circle" size={22} color={C.green} /> : <Text style={{ fontSize: 15, fontWeight: '900', color: '#0F2140' }}>{num}</Text>}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.text }}>
                    {activeLv?.label ?? 'Level 1'} · {mockMode === 'full' ? 'Full' : 'Half'} {ko ? `실전 모의고사 ${num}회` : `Mock #${num}`}
                  </Text>
                  <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>
                    {score !== undefined
                      ? `${ko ? '최고 점수' : 'Best'}: ${score}% · ${totalQ}${ko ? '문항' : ' Qs'}`
                      : `${totalQ}${ko ? '문항' : ' Qs'} · ~${totalMin}${ko ? '분' : ' min'} · OMR + ${ko ? '성적표' : 'Report'}`}
                  </Text>
                </View>
                {!mockOk ? (
                  <View style={{ backgroundColor: '#FF6B7B', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 }}>
                    <Text style={{ fontSize: 11, fontWeight: '800', color: '#fff' }}>{plan === 'free' && mockMode === 'half' ? 'PRO' : 'PLUS'}</Text>
                  </View>
                ) : (
                  <Ionicons name="play-circle" size={34} color="#0F2140" />
                )}
              </Card>
            </Pressable>
          );
        })}
      </ScrollView>
      <TabBar tab="tryout" />
    </Screen>
  );
}

/* ---------- Profile tab ---------- */
function Row({ label, value, onPress }: { label: string; value: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
      <Text style={{ flex: 1, fontSize: 15, color: C.text }}>{label}</Text>
      <Text style={{ fontSize: 15, color: C.sub, marginRight: 4 }}>{value}</Text>
      {onPress ? <Ionicons name="chevron-forward" size={18} color={C.muted} /> : null}
    </Pressable>
  );
}

export function ProfileScreen() {
  const displayName = useDisplayName();
  const [editName, setEditName] = useState<string | null>(null); // the name being typed
  const [levelOpen, setLevelOpen] = useState(false);
  const [langPickerOpen, setLangPickerOpen] = useState(false);
  const [pendingLang, setPendingLang] = useState<TL | null>(null);
  const saveName = () => { if (editName?.trim()) set({ name: editName.trim() }); setEditName(null); };
  const { s, set, reset } = useStore();
  const { sub, setSub, isAdmin, plan, trialActive, trialDaysLeft, bypassAdmin } = useSubscription();
  const { cp } = useCourseProgress();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const { L, unit, done } = useCourse();
  const auth = useAuth();
  const email = auth.session?.user.email;
  const langCheck = canChangeLanguage(sub, isAdmin);
  const reportOk = canAccessParentReport(sub, isAdmin);
  const [learners, setLearners] = useState<number | null>(null);
  useEffect(() => {
    if (!auth.isAdmin || !firestoreDb) return;
    getCountFromServer(collection(firestoreDb, 'momoring_progress'))
      .then((snap) => setLearners(snap.data().count))
      .catch(() => setLearners(null));
  }, [auth.isAdmin]);
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
        <View style={{ alignItems: 'center' }}>
          <View style={[{ width: 130, height: 130, borderRadius: 65, backgroundColor: L.tint, alignItems: 'center', justifyContent: 'flex-end', overflow: 'visible' }, shadow]}><Mascot k={L.img.peek} width={150} style={{ marginBottom: -2 }} /></View>
          <Text style={{ fontSize: 24, fontWeight: '800', color: C.text, marginTop: 12 }}>{displayName}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}><Flag k={L.img.flag} h={14} /><Text style={{ color: C.sub, marginLeft: 6 }}>{L.country} · {L.mascot[nl]} · {s.level ?? 'A1'}</Text></View>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 18 }}>
          {[{ v: `${s.streak}`, l: 'Day streak', i: 'flame' }, { v: `${s.xp}`, l: 'Total XP', i: 'flash' }, { v: `${done}/6`, l: lessonLabel(unit), i: 'map' }].map((x, i) => (
            <Card key={i} style={{ flex: 1, marginHorizontal: 4, padding: 12 }}>
              <Ionicons name={x.i as keyof typeof Ionicons.glyphMap} size={18} color={C.coral} />
              <Text style={{ fontSize: 22, fontWeight: '800', color: C.text, marginTop: 4 }}>{x.v}</Text>
              <Text style={{ fontSize: 12, color: C.sub }}>{x.l}</Text>
            </Card>
          ))}
        </View>

        {/* Momoring Plan summary card */}
        <Pressable onPress={() => nav.push({ name: 'pricing' })} style={{ marginTop: 16 }}>
          <LinearGradient
            colors={['#FF7484', '#FF99A0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center' }}
          >
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.28)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Ionicons name="sparkles" size={22} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: 'rgba(255,255,255,0.9)' }}>
                {bypassAdmin
                  ? (nl === 'ko' ? '관리자 계정 · 전체 권한' : 'Admin Account · Full Access')
                  : (nl === 'ko' ? '현재 멤버십 플랜' : 'Current Plan')}
              </Text>
              <Text style={{ fontSize: 18, fontWeight: '900', color: '#fff', marginTop: 1 }}>
                {bypassAdmin
                  ? (nl === 'ko' ? '🛡️ Admin · Plus 무제한' : '🛡️ Admin · Full Access')
                  : trialActive
                    ? (nl === 'ko' ? `Pro 무료 체험 (D-${trialDaysLeft})` : `Pro Trial (D-${trialDaysLeft})`)
                    : `Momoring ${planLabel(plan)}`}
              </Text>
            </View>
            <View style={{ backgroundColor: '#fff', borderRadius: 999, paddingHorizontal: 13, paddingVertical: 7 }}>
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: '#E24A63' }}>
                {bypassAdmin
                  ? (nl === 'ko' ? '전체 개방' : 'Full Access')
                  : plan === 'plus'
                    ? (nl === 'ko' ? '플랜 보기' : 'View')
                    : (nl === 'ko' ? '업그레이드' : 'Upgrade')}
              </Text>
            </View>
          </LinearGradient>
        </Pressable>

        <Card style={{ marginTop: 16, paddingHorizontal: 16 }}>
          {editName === null ? (
            <Row label={nl === 'ko' ? '이름' : 'Name'} value={displayName} onPress={() => setEditName(displayName)} />
          ) : (
            <TextInput value={editName} onChangeText={setEditName} autoFocus selectTextOnFocus returnKeyType="done" onSubmitEditing={saveName} onBlur={saveName} maxLength={20}
              style={{ paddingVertical: 14, fontSize: 15, color: C.text, borderBottomWidth: 1, borderBottomColor: C.coral }} />
          )}
          <Row label={tr('iSpeak', nl)} value={nl === 'ko' ? '한국어' : 'English'} onPress={() => set({ nl: nl === 'ko' ? 'en' : 'ko', tl: auth.isAdmin && nl === 'ko' && s.tl === 'en' ? 'zh' : s.tl })} />
          <Row label={tr('learning', nl)} value={L.country} />
          {!bypassAdmin ? (
            <Row
              label={nl === 'ko' ? `학습 언어 변경 (월 ${LANGUAGE_CHANGES_PER_MONTH}회)` : `Change language (${LANGUAGE_CHANGES_PER_MONTH}x/mo)`}
              value={langCheck.allowed ? (nl === 'ko' ? '변경 가능' : 'Available') : langCheck.reason === 'cooldown' ? (nl === 'ko' ? `${langCheck.daysLeft}일 후 가능` : `In ${langCheck.daysLeft}d`) : 'PRO'}
              onPress={() => {
                if (langCheck.allowed) setLangPickerOpen(!langPickerOpen);
                else nav.push({ name: 'pricing', reason: 'language', recommended: 'pro' });
              }}
            />
          ) : null}
          {!bypassAdmin && langPickerOpen && langCheck.allowed ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
              {targetsFor(nl).filter((c) => c !== s.tl).map((c) => (
                <Pressable
                  key={c}
                  onPress={() => setPendingLang(c)}
                  style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF0F1', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 7 }}
                >
                  <Flag k={LANGS[c].img.flag} h={12} />
                  <Text style={{ fontSize: 13, fontWeight: '700', color: C.text, marginLeft: 5 }}>{LANGS[c].country}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
          <Row
            label={nl === 'ko' ? '📊 주간 부모님 학습 리포트' : '📊 Weekly Parent Report'}
            value={reportOk ? (nl === 'ko' ? '열기' : 'Open') : (nl === 'ko' ? '미리보기' : 'Preview')}
            onPress={() => nav.push({ name: 'parentReport' })}
          />
          <Row label={nl === 'ko' ? '효과음' : 'Sound effects'} value={s.sound ? (nl === 'ko' ? '켜짐' : 'On') : (nl === 'ko' ? '꺼짐' : 'Off')} onPress={() => { const on = !s.sound; set({ sound: on }); playSfx('correct', on); }} />
          <Row
            label={nl === 'ko' ? '하루 목표 시간' : 'Daily study goal'}
            value={`${s.dailyMinutes ?? 10}${nl === 'ko' ? '분' : ' min'}`}
            onPress={() => {
              const order: (5 | 10 | 15 | 20)[] = [5, 10, 15, 20];
              const cur = s.dailyMinutes ?? 10;
              set({ dailyMinutes: order[(order.indexOf(cur) + 1) % order.length] });
            }}
          />
          <Row
            label={nl === 'ko' ? '발음 힌트 기본 표시' : 'Default pronunciation hints'}
            value={s.showHintsDefault !== false ? (nl === 'ko' ? '켜짐' : 'On') : (nl === 'ko' ? '꺼짐' : 'Off')}
            onPress={() => set({ showHintsDefault: !(s.showHintsDefault !== false) })}
          />
          <Row label={nl === 'ko' ? '🏆 내 수료증' : '🏆 My Certificates'} value={`${(s.certificates ?? []).length}${nl === 'ko' ? '개' : ''}`} onPress={() => nav.push({ name: 'certificates' })} />
          <Row label="Goal" value={s.goal === 'exam' ? `Exam Prep · ${s.exam ?? L.exams[0].label}` : 'Speak with Locals'} onPress={() => {
            if (bypassAdmin || plan === 'plus') nav.push({ name: 'goal' });
            else if (plan === 'pro' && sub.activeTrack === 'exam' && L.exams.length > 1) nav.push({ name: 'exam' });
            else nav.push({ name: 'pricing', reason: 'track', recommended: 'plus' });
          }} />
          <Row label={nl === 'ko' ? '내 레벨 변경 (올리기 / 내리기)' : 'Change level (Up / Down)'} value={cp.placementLabel ?? (nl === 'ko' ? '설정' : 'Set')} onPress={() => setLevelOpen(true)} />
        </Card>
        {auth.isAdmin ? (
          <Card style={{ marginTop: 16, padding: 14 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.text, marginBottom: 8 }}>
              🛡️ {nl === 'ko' ? '관리자 · 플랜 / 지역 가격 미리보기' : 'Admin · Plan & Region Preview'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {([null, 'free', 'pro', 'plus'] as (PlanType | null)[]).map((pOpt) => {
                const on = (sub.simPlan ?? null) === pOpt;
                return (
                  <Pressable
                    key={pOpt ?? 'admin'}
                    onPress={() => setSub({ simPlan: pOpt })}
                    style={{ flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center', backgroundColor: on ? '#FF6B7B' : '#FFF0F1' }}
                  >
                    <Text style={{ fontSize: 11.5, fontWeight: '800', color: on ? '#fff' : '#7B6966' }}>
                      {pOpt === null ? 'Admin' : pOpt.toUpperCase()}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
              {(['kr', 'tier1', 'tier2'] as PricingTier[]).map((tOpt) => {
                const on = sub.pricingTier === tOpt;
                return (
                  <Pressable
                    key={tOpt}
                    onPress={() => setSub({ pricingTier: tOpt, pricingTierManual: true })}
                    style={{ flex: 1, paddingVertical: 7, borderRadius: 10, alignItems: 'center', backgroundColor: on ? '#322624' : '#F4ECEC' }}
                  >
                    <Text style={{ fontSize: 11.5, fontWeight: '700', color: on ? '#fff' : '#6E5E5C' }}>
                      {tOpt === 'kr' ? 'KR (₩)' : tOpt === 'tier1' ? 'Global ($)' : 'Emerging ($)'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Card>
        ) : null}
        {bypassAdmin ? (
          <>
            <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 20, marginBottom: 10 }}>{tr('switchLang', nl)}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
              {targetsFor(nl).map((c) => (
                <Tap key={c} onPress={() => { set({ tl: c, exam: null }); if (!isPlaced(s, c)) nav.push({ name: 'goal' }); }} style={{ width: '31%', marginBottom: 10 }}>
                  <View style={[st.card, { marginTop: 34, borderWidth: 2.5, borderColor: s.tl === c ? C.coral : 'transparent' }]}>
                    <Stage height={62} pop={34} tint={LANGS[c].tint}><Mascot k={LANGS[c].img.peek} width={90 * IMG[LANGS[c].img.peek].ar} /></Stage>
                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 6 }}><Flag k={LANGS[c].img.flag} h={11} /><Text style={{ fontSize: 13, fontWeight: '600', color: C.text, marginLeft: 5 }}>{LANGS[c].country}</Text></View>
                  </View>
                </Tap>
              ))}
            </View>
          </>
        ) : null}
        {auth.session ? (
          <Card style={{ marginTop: 16, paddingHorizontal: 16 }}>
            <Row label={nl === 'ko' ? '계정' : 'Account'} value={email ?? ''} />
            {auth.isAdmin ? <Row label="🛡️ Admin" value={learners === null ? '…' : `${learners} ${nl === 'ko' ? '명 학습자' : 'learners'}`} /> : null}
            {auth.isAdmin ? <Row label={nl === 'ko' ? '🛡️ 관리자 · 수료증 관리 / 다운로드' : '🛡️ Admin · Certificates & Downloads'} value={nl === 'ko' ? '열기' : 'Open'} onPress={() => nav.push({ name: 'certificates', admin: true })} /> : null}
            <Row label={nl === 'ko' ? '로그아웃' : 'Sign out'} value="" onPress={() => { signOut(); nav.reset({ name: 'tabs', tab: 'learn' }); }} />
          </Card>
        ) : auth.enabled ? (
          <Card style={{ marginTop: 16, padding: 16 }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: C.text }}>
              {nl === 'ko' ? '☁️ Firebase에 학습 기록 저장하기' : '☁️ Sync progress to Firebase'}
            </Text>
            <Text style={{ fontSize: 13, color: C.sub, marginTop: 4, lineHeight: 19 }}>
              {nl === 'ko' ? '로그인하면 XP, 6노드 진행률, 모의고사 성적이 기기 간 자동 동기화돼요.' : 'Sign in to back up your XP, 6-node progress, and mock exam scores.'}
            </Text>
            <CTA label={nl === 'ko' ? '로그인 / 회원가입' : 'Sign in / Create account'} style={{ marginTop: 12 }} onPress={() => nav.push({ name: 'login', promptReason: 'profile' })} />
          </Card>
        ) : null}
        {auth.isAdmin ? (
          <Pressable onPress={() => { reset(); nav.reset({ name: 'native' }); }} style={{ alignItems: 'center', marginTop: 16 }}>
            <Text style={{ color: C.coralText, fontWeight: '600' }}>{tr('reset', nl)}</Text>
          </Pressable>
        ) : null}
        {s.tl === 'ja' ? (
          <View style={{ marginTop: 22, alignItems: 'center' }}>
            <Text style={{ fontSize: 12, lineHeight: 18, color: C.sub, textAlign: 'center' }}>
              {nl === 'ko' ? 'JLPT 단어 급수는 Jonathan Waller의 JLPT 자료를 참고해 골라 정리했어요. 공식 급수표가 아니에요.' : "JLPT word levels are selected and adapted from Jonathan Waller's JLPT Resources. They are not an official list."}
            </Text>
            <View style={{ flexDirection: 'row' }}>
              {[['tanos.co.uk/jlpt', 'https://www.tanos.co.uk/jlpt/'], ['CC BY', 'https://creativecommons.org/share-your-work/cclicenses/']].map(([label, url]) => (
                <Pressable key={url} accessibilityRole="link" onPress={() => Linking.openURL(url)} style={{ padding: 8 }}>
                  <Text style={{ fontSize: 12, color: C.coralText, textDecorationLine: 'underline' }}>{label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
      <LevelAdjustModal visible={levelOpen} onClose={() => setLevelOpen(false)} />
      <Modal visible={pendingLang !== null} transparent animationType="fade" onRequestClose={() => setPendingLang(null)}>
        <Pressable
          onPress={() => setPendingLang(null)}
          style={{ flex: 1, backgroundColor: 'rgba(30,20,20,0.48)', alignItems: 'center', justifyContent: 'center', padding: 24 }}
        >
          <Pressable
            onPress={() => {}}
            style={[st.card, { width: '100%', maxWidth: 360, padding: 22 }]}
          >
            <View style={{ alignItems: 'center', marginBottom: 12 }}>
              <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFF0EE', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="warning-outline" size={26} color={C.coral} />
              </View>
            </View>
            <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'center' }}>
              {nl === 'ko' ? '정말 학습 언어를 바꿀까요?' : 'Change your learning language?'}
            </Text>
            {pendingLang ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 12, gap: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F1EE', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 }}>
                  <Flag k={LANGS[s.tl ?? 'zh'].img.flag} h={13} />
                  <Text style={{ fontSize: 13.5, fontWeight: '700', color: C.text, marginLeft: 6 }}>{LANGS[s.tl ?? 'zh'].country}</Text>
                </View>
                <Ionicons name="arrow-forward" size={16} color={C.coral} />
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.coralSoft, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: '#F6AFA3' }}>
                  <Flag k={LANGS[pendingLang].img.flag} h={13} />
                  <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText, marginLeft: 6 }}>{LANGS[pendingLang].country}</Text>
                </View>
              </View>
            ) : null}
            <View style={{ backgroundColor: '#FFF3F0', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 14, padding: 12, marginTop: 14 }}>
              <Text style={{ fontSize: 13.5, fontWeight: '700', color: C.coralText, lineHeight: 20, textAlign: 'center' }}>
                {nl === 'ko'
                  ? `학습 언어 변경은 월에 ${LANGUAGE_CHANGES_PER_MONTH}번(${LANGUAGE_CHANGE_COOLDOWN_DAYS}일마다 1회)만 기회가 있어요.\n지금 변경하면 앞으로 ${LANGUAGE_CHANGE_COOLDOWN_DAYS}일 동안은 다시 바꿀 수 없어요.`
                  : `You only get ${LANGUAGE_CHANGES_PER_MONTH} language change per month (once every ${LANGUAGE_CHANGE_COOLDOWN_DAYS} days).\nIf you switch now, you won't be able to change again for ${LANGUAGE_CHANGE_COOLDOWN_DAYS} days.`}
              </Text>
            </View>
            <Text style={{ fontSize: 12.5, color: C.sub, textAlign: 'center', marginTop: 10, lineHeight: 18 }}>
              {nl === 'ko' ? '기존 언어의 학습 기록은 그대로 보관돼요.' : 'Your progress in your current language stays saved.'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
              <Pressable
                onPress={() => setPendingLang(null)}
                style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, backgroundColor: '#F5EFEC', borderWidth: 1, borderColor: C.line }}
              >
                <Text style={{ fontSize: 14.5, fontWeight: '700', color: C.text }}>{nl === 'ko' ? '취소' : 'Cancel'}</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  if (!pendingLang) return;
                  const target = pendingLang;
                  const nowIso = new Date().toISOString();
                  set({ tl: target, exam: null, sub: { ...sub, activeLanguage: target, lastLanguageChangedAt: nowIso } });
                  setPendingLang(null);
                  setLangPickerOpen(false);
                  if (!isPlaced(s, target)) nav.push({ name: 'goal' });
                }}
                style={{ flex: 1.45, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, paddingHorizontal: 10, borderRadius: 14, backgroundColor: C.coral }}
              >
                <Text style={{ fontSize: 13.5, fontWeight: '800', color: '#fff', textAlign: 'center' }}>
                  {nl === 'ko' ? `네, 변경할게요 (월 ${LANGUAGE_CHANGES_PER_MONTH}회 기회 사용)` : `Yes, switch (uses ${LANGUAGE_CHANGES_PER_MONTH}/mo)`}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
      <TabBar tab="profile" />
    </Screen>
  );
}
