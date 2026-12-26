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
  const { sub, isAdmin } = useSubscription();
  const displayName = useDisplayName();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[tl];

  if (!canAccessParentReport(sub, isAdmin)) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
          <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12 }}>
            {ko ? '주간 부모님 학습 리포트' : 'Weekly Parent Report'}
          </Text>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
          <Card style={{ padding: 24, alignItems: 'center' }}>
            <Ionicons name="lock-closed" size={40} color={C.coral} />
            <Text style={{ fontSize: 20, fontWeight: '800', color: C.text, marginTop: 12, textAlign: 'center' }}>
              {ko ? 'Pro · Plus 전용 리포트예요' : 'Pro & Plus Feature'}
            </Text>
            <Text style={{ fontSize: 14, color: C.sub, marginTop: 8, textAlign: 'center', lineHeight: 21 }}>
              {ko
                ? '주간 학습 일수, 영역별 성취도, 배운 표현 TOP 3와 복습 필요 표현을 매주 한눈에 확인해 보세요.'
                : 'Track weekly study days, skill mastery, top learned expressions, and words to review.'}
            </Text>
            <CTA
              label={ko ? '플랜 업그레이드하기' : 'Upgrade Plan'}
              icon="sparkles"
              style={{ alignSelf: 'stretch', marginTop: 18 }}
              onPress={() => nav.push({ name: 'pricing', reason: 'report', recommended: 'pro' })}
            />
          </Card>
        </View>
      </Screen>
    );
  }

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
          <Ionicons name={Platform.OS === 'web' ? 'print-outline' : 'share-outline'} size={18} color="#E24A63" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 36, gap: 14 }}>
        {/* Summary KPI row */}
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

        {/* Mon-Sun bar chart */}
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
      </ScrollView>
    </Screen>
  );
}
