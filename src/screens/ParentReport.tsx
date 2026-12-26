// Weekly Parent Report screen (Pro & Plus exclusive).
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, Pressable, ScrollView, Share, Text, View } from 'react-native';
import { LANGS } from '../content';
import { packOf } from '../daily';
import { canAccessParentReport } from '../lib/accessControl';
import { useNav } from '../nav';
import { useCourseProgress, useDisplayName, useStore, useSubscription } from '../store';
import { C } from '../theme';
import { CTA, Card, RoundIcon, Screen } from '../ui';

const DAY_LABELS_KO = ['월', '화', '수', '목', '금', '토', '일'];
const DAY_LABELS_EN = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function ParentReportScreen() {
  const { s } = useStore();
  const { cp, tl } = useCourseProgress();
  const { sub, isAdmin, trialActive, trialDaysLeft } = useSubscription();
  const displayName = useDisplayName();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[tl];
  const reportUnlocked = canAccessParentReport(sub, isAdmin);

  const weekXp = s.weekXp ?? [0, 0, 0, 0, 0, 0, 0];
  const studyDays = weekXp.filter((x) => x > 0).length;
  const totalWeekXp = weekXp.reduce((a, b) => a + b, 0);
  const estMinutes = Math.max(studyDays * 5, Math.round(totalWeekXp * 0.45));
  const maxXp = Math.max(30, ...weekXp);

  const pack = packOf(tl);
  const completedWordIds: string[] = [];
  if (pack) {
    for (const dayId of [...cp.dayDone].slice(-5).reverse()) {
      const day = pack.days.find((d) => d.id === dayId);
      if (day) completedWordIds.push(...day.newWords);
    }
  }
  const topWords = completedWordIds
    .map((id) => pack?.words[id])
    .filter((w): w is NonNullable<typeof w> => !!w)
    .slice(0, 3);
  const reviewWords = cp.wordsMissed
    .map((id) => pack?.words[id])
    .filter((w): w is NonNullable<typeof w> => !!w)
    .slice(0, 5);

  const shareText = ko
    ? `[Momoring 주간 리포트] ${displayName} (${L.country})\n- 이번 주 학습 일수: ${studyDays}/7일\n- 예상 학습 시간: 약 ${estMinutes}분\n- 주간 XP: ${totalWeekXp} XP / 연속 ${s.streak}일\n- 완료 레슨: ${cp.dayDone.length}개 · 드라마: ${s.drama.length}씬`
    : `[Momoring Weekly Report] ${displayName} (${L.country})\n- Study days: ${studyDays}/7\n- Est. study time: ${estMinutes} min\n- Weekly XP: ${totalWeekXp} XP · Streak: ${s.streak}d\n- Lessons done: ${cp.dayDone.length} · Drama scenes: ${s.drama.length}`;

  const onShare = async () => {
    if (!reportUnlocked) {
      nav.push({ name: 'pricing', reason: 'report', recommended: 'pro' });
      return;
    }
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.print();
    } else {
      await Share.share({ message: shareText });
    }
  };

  return (
    <Screen style={{ backgroundColor: '#FFF5F5' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
        <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }}>
            📊 {ko ? '주간 부모님 학습 리포트' : 'Weekly Parent Report'}
          </Text>
          <Text style={{ fontSize: 12.5, color: C.sub }}>
            {displayName} · {L.country} · {cp.placementLabel ?? (ko ? '기초 과정' : 'Starter')}
          </Text>
        </View>
        <Pressable onPress={onShare} style={{ backgroundColor: '#FFE8EB', borderRadius: 12, paddingHorizontal: 11, paddingVertical: 7 }}>
          <Ionicons name={reportUnlocked ? (Platform.OS === 'web' ? 'print-outline' : 'share-outline') : 'lock-closed-outline'} size={18} color="#E24A63" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 36, gap: 14 }}>
        {trialActive ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFE8EB', borderWidth: 1, borderColor: '#FFC4CB', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 }}>
            <Text style={{ flex: 1, fontSize: 13, fontWeight: '700', color: '#E24A63' }}>
              {ko
                ? `🎁 7일 무료 체험 중 (D-${trialDaysLeft}) · 모든 분석을 자유롭게 확인해 보세요`
                : `🎁 7-day free trial (D-${trialDaysLeft}) · Full report unlocked`}
            </Text>
          </View>
        ) : null}

        {/* Summary KPI row (always visible — real learner data preview) */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[
            { label: ko ? '학습 일수' : 'Study Days', value: `${studyDays}/7`, sub: ko ? '이번 주' : 'this week', icon: 'calendar-outline' as const },
            { label: ko ? '학습 시간' : 'Est. Time', value: `${estMinutes}m`, sub: ko ? '예상 누적' : 'estimated', icon: 'time-outline' as const },
            { label: ko ? '주간 XP' : 'Weekly XP', value: `${totalWeekXp}`, sub: `${s.streak}${ko ? '일 연속' : 'd streak'}`, icon: 'flame-outline' as const },
          ].map((k) => (
            <Card key={k.label} style={{ flex: 1, padding: 14, alignItems: 'center' }}>
              <Ionicons name={k.icon} size={18} color="#FF6B7B" />
              <Text style={{ fontSize: 22, fontWeight: '900', color: C.text, marginTop: 4 }}>{k.value}</Text>
              <Text style={{ fontSize: 11.5, fontWeight: '700', color: C.text }}>{k.label}</Text>
              <Text style={{ fontSize: 10.5, color: C.sub }}>{k.sub}</Text>
            </Card>
          ))}
        </View>

        {/* Mon-Sun bar chart (always visible) */}
        <Card style={{ padding: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, marginBottom: 14 }}>
            {ko ? '요일별 학습량 (XP)' : 'Daily Activity (XP)'}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 110, gap: 6 }}>
            {weekXp.map((xp, idx) => {
              const pct = Math.max(8, Math.round((xp / maxXp) * 100));
              return (
                <View key={idx} style={{ flex: 1, alignItems: 'center' }}>
                  <Text style={{ fontSize: 10, color: C.sub, marginBottom: 4 }}>{xp > 0 ? xp : ''}</Text>
                  <View style={{ width: '72%', height: 76, justifyContent: 'flex-end', backgroundColor: '#FFF0F1', borderRadius: 8, overflow: 'hidden' }}>
                    <View style={{ height: `${xp > 0 ? pct : 0}%`, backgroundColor: '#FF6B7B', borderRadius: 8 }} />
                  </View>
                  <Text style={{ fontSize: 11.5, fontWeight: '700', color: xp > 0 ? C.text : C.muted, marginTop: 5 }}>
                    {ko ? DAY_LABELS_KO[idx] : DAY_LABELS_EN[idx]}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card>

        {/* Deep analysis cards — blurred real-data preview for post-trial Free users */}
        <View style={{ position: 'relative' }}>
          <View
            pointerEvents={reportUnlocked ? 'auto' : 'none'}
            style={[
              { gap: 14 },
              !reportUnlocked
                ? ({
                    opacity: 0.24,
                    ...(Platform.OS === 'web' ? { filter: 'blur(5px)' } : null),
                  } as object)
                : null,
            ]}
          >
            {/* Area progress */}
            <Card style={{ padding: 16 }}>
              <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, marginBottom: 10 }}>
                {ko ? '영역별 성취도' : 'Progress Breakdown'}
              </Text>
              {[
                { label: ko ? '정규 레슨 완료' : 'Lessons completed', value: `${cp.dayDone.length}` },
                { label: ko ? '드라마 시나리오 통과' : 'Drama scenes passed', value: `${s.drama.length}` },
                { label: ko ? '모의고사 응시 완료' : 'Mock tests completed', value: `${Object.keys(s.mockDone ?? {}).length}` },
                { label: ko ? '발급된 수료증' : 'Certificates earned', value: `${(s.certificates ?? []).length}` },
              ].map((row) => (
                <View key={row.label} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
                  <Text style={{ fontSize: 14, color: C.text, fontWeight: '600' }}>{row.label}</Text>
                  <Text style={{ fontSize: 14.5, color: '#E24A63', fontWeight: '800' }}>{row.value}</Text>
                </View>
              ))}
            </Card>

            {/* Top 3 learned expressions */}
            <Card style={{ padding: 16 }}>
              <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, marginBottom: 8 }}>
                🌟 {ko ? '최근 배운 핵심 표현 TOP 3' : 'Top 3 Learned Expressions'}
              </Text>
              {topWords.length === 0 ? (
                <Text style={{ fontSize: 13.5, color: C.sub }}>
                  {ko ? '첫 레슨을 완료하면 이곳에 배운 표현이 자동으로 모여요!' : 'Finish your first lesson to see top learned expressions here!'}
                </Text>
              ) : (
                topWords.map((w, i) => (
                  <View key={w.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: i < topWords.length - 1 ? 1 : 0, borderBottomColor: C.lineSoft }}>
                    <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFE8EB', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                      <Text style={{ fontSize: 12, fontWeight: '800', color: '#E24A63' }}>{i + 1}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.text }}>{w.hanzi}</Text>
                      <Text style={{ fontSize: 12.5, color: C.sub }}>{w.pinyin ? `${w.pinyin} · ` : ''}{w.meaning[nl]}</Text>
                    </View>
                  </View>
                ))
              )}
            </Card>

            {/* Words to review */}
            <Card style={{ padding: 16 }}>
              <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, marginBottom: 8 }}>
                🔁 {ko ? '복습이 필요한 표현' : 'Needs Review'}
              </Text>
              {reviewWords.length === 0 ? (
                <Text style={{ fontSize: 13.5, color: C.green, fontWeight: '600' }}>
                  {ko ? '잘하고 있어요! 현재 밀린 복습 단어가 없습니다.' : 'Great job! No missed expressions waiting for review.'}
                </Text>
              ) : (
                reviewWords.map((w) => (
                  <View key={w.id} style={{ paddingVertical: 6 }}>
                    <Text style={{ fontSize: 14.5, fontWeight: '700', color: C.text }}>{w.hanzi}</Text>
                    <Text style={{ fontSize: 12.5, color: C.sub }}>{w.meaning[nl]}</Text>
                  </View>
                ))
              )}
            </Card>
          </View>

          {!reportUnlocked ? (
            <View style={{ position: 'absolute', left: 0, right: 0, top: 24, alignItems: 'center', paddingHorizontal: 10 }}>
              <Card style={{ width: '100%', padding: 22, alignItems: 'center', borderWidth: 1.5, borderColor: '#FFC4CB' }}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFE8EB', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="lock-closed" size={24} color="#E24A63" />
                </View>
                <Text style={{ fontSize: 18, fontWeight: '900', color: C.text, marginTop: 12, textAlign: 'center' }}>
                  {ko ? '내 상세 학습 분석 & 복습 표현 확인하기' : 'Unlock Your Full Learning Analysis'}
                </Text>
                <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 6, textAlign: 'center', lineHeight: 20 }}>
                  {ko
                    ? `이번 주 학습 기록(레슨 ${cp.dayDone.length}개 · 복습 단어 ${cp.wordsMissed.length}개)이 준비됐어요. 영역별 성취도와 배운 표현 TOP 3를 바로 열어 보세요.`
                    : `Your weekly breakdown (${cp.dayDone.length} lessons · ${cp.wordsMissed.length} review words) is ready. Upgrade to reveal full insights.`}
                </Text>
                <CTA
                  label={ko ? '내 분석 확인하기 (Pro)' : 'Reveal My Report (Pro)'}
                  icon="sparkles"
                  style={{ alignSelf: 'stretch', marginTop: 16 }}
                  onPress={() => nav.push({ name: 'pricing', reason: 'report', recommended: 'pro' })}
                />
              </Card>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}
