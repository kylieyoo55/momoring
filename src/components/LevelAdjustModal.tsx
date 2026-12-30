import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { CEFR_LEVELS, cefrByBand, cefrForExamLabel } from '../certificates';
import { NL } from '../content';
import { bandOfWeek, bandWeeksOf, courseState, examMap, examTrackOf, hasExamMap, packOf, totalWeeksOf } from '../daily';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { BAND_LABEL, bandLabel, startWeekFor } from '../placement';
import { Level, courseKey, useCourseProgress, useStore } from '../store';
import { C, shadow } from '../theme';
import { CTA, RoundIcon } from '../ui';

const CEFR_TO_STORE_LEVEL: Level[] = ['A1', 'A1', 'A2', 'B1', 'B1', 'C1', 'C1'];

export function LevelAdjustModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { isAdmin } = useAuth();
  const { s, set } = useStore();
  const { cp, tl } = useCourseProgress();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en';
  const ko = nl === 'ko';
  const ckKey = courseKey(tl, s.goal, s.exam);
  const isExam = s.goal === 'exam';
  const examMapMode = isExam && hasExamMap(tl);

  const renderExamRows = () => {
    if (!hasExamMap(tl)) return null;
    const levels = examMap(tl, s.exam);
    const spec = examTrackOf(tl, s.exam);
    const ck = spec.ck;
    const curIdx = Math.min(s.unit?.[ck] ?? 0, Math.max(0, spec.units.length - 1));
    const curLevel = Math.max(0, levels.findIndex((lv) => curIdx >= lv.from && curIdx <= lv.to));

    return levels.map((lv, li) => {
      const cefr = cefrForExamLabel(lv.label);
      const chCount = lv.chapters.length;
      const isCur = li === curLevel;
      const canInstant = li < curLevel || isAdmin;
      const labelAction = isCur
        ? (ko ? '현재 레벨' : 'Current')
        : canInstant
          ? (li > curLevel && isAdmin ? (ko ? '바로 이동' : 'Move') : (ko ? '바로 내리기' : 'Step down'))
          : (ko ? '⚡ 점프 시험' : '⚡ Jump test');

      const onSelect = () => {
        if (isCur) {
          onClose();
          return;
        }
        if (canInstant) {
          set({
            unit: { ...s.unit, [ck]: lv.from },
            unlocked: {
              ...s.unlocked,
              [ck]: isAdmin && li > curLevel
                ? Math.max(s.unlocked?.[ck] ?? 0, lv.from)
                : Math.min(s.unlocked?.[ck] ?? 0, lv.from),
            },
            level: CEFR_TO_STORE_LEVEL[Math.min(li, 6)],
            course: {
              ...s.course,
              [ckKey]: {
                ...cp,
                placementBand: li + 1,
                placementLabel: lv.label,
                startWeek: startWeekFor(tl, Math.min(li + 1, 6)),
                calib: [],
                calibAsked: false,
              },
            },
          });
          onClose();
          return;
        }
        onClose();
        nav.push({ name: 'lesson', step: 5, mode: 'skip', target: lv.from });
      };

      return (
        <Pressable
          key={lv.label}
          onPress={onSelect}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isCur ? '#FFF5F2' : '#fff',
            borderRadius: 14,
            paddingHorizontal: 12,
            paddingVertical: 11,
            borderWidth: isCur ? 1.8 : 1,
            borderColor: isCur ? C.coral : C.lineSoft,
            marginBottom: 9,
          }}
        >
          <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: cefr.bg, borderWidth: 1, borderColor: cefr.color, marginRight: 10 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: cefr.color }}>{cefr.cefr}</Text>
          </View>
          <View style={{ flex: 1, marginRight: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>
                {lv.label} · {ko ? cefr.ko : cefr.en}
              </Text>
              {isAdmin ? (
                <View style={{ backgroundColor: '#FFF0EC', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 999, paddingHorizontal: 7, paddingVertical: 1.5 }}>
                  <Text style={{ fontSize: 11, fontWeight: '800', color: C.coralText }}>
                    {ko ? `${chCount}챕터` : `${chCount} ch`}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>{cefr.summary[nl]}</Text>
          </View>
          <View
            style={{
              backgroundColor: isCur ? C.coral : canInstant ? C.greenBg : C.coralSoft,
              borderRadius: 10,
              paddingHorizontal: 9,
              paddingVertical: 5,
            }}
          >
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: isCur ? '#fff' : canInstant ? C.green : C.coralText }}>
              {labelAction}
            </Text>
          </View>
        </Pressable>
      );
    });
  };

  const renderEnExamRows = () => {
    const labels = BAND_LABEL.en;
    const curBand = Math.max(0, Math.min(cp.placementBand ?? 0, labels.length - 1));
    return labels.map((rawLabel, b) => {
      const lv = cefrByBand(b);
      const displayLabel = b === 0 ? (ko ? 'Pre-A1 · 처음부터' : 'Pre-A1 · Starter') : rawLabel;
      const isCur = b === curBand;
      const canInstant = b < curBand || isAdmin;
      const labelAction = isCur
        ? (ko ? '현재 레벨' : 'Current')
        : canInstant
          ? (b > curBand && isAdmin ? (ko ? '바로 이동' : 'Move') : (ko ? '바로 내리기' : 'Step down'))
          : (ko ? '🎯 레벨 테스트' : '🎯 Level test');

      const onSelect = () => {
        if (isCur) {
          onClose();
          return;
        }
        if (canInstant) {
          set({
            level: CEFR_TO_STORE_LEVEL[Math.min(b, 6)],
            course: {
              ...s.course,
              [ckKey]: {
                ...cp,
                placementBand: b,
                placementLabel: bandLabel(tl, b, nl, 'exam', s.exam),
                startWeek: 1,
                calib: [],
                calibAsked: false,
              },
            },
          });
          onClose();
          return;
        }
        onClose();
        nav.push({ name: 'levelTest' });
      };

      return (
        <Pressable
          key={`${b}-${rawLabel}`}
          onPress={onSelect}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isCur ? '#FFF5F2' : '#fff',
            borderRadius: 14,
            paddingHorizontal: 12,
            paddingVertical: 11,
            borderWidth: isCur ? 1.8 : 1,
            borderColor: isCur ? C.coral : C.lineSoft,
            marginBottom: 9,
          }}
        >
          <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: lv.bg, borderWidth: 1, borderColor: lv.color, marginRight: 10 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: lv.color }}>{lv.cefr}</Text>
          </View>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>{displayLabel}</Text>
            <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>{lv.summary[nl]}</Text>
          </View>
          <View
            style={{
              backgroundColor: isCur ? C.coral : canInstant ? C.greenBg : C.coralSoft,
              borderRadius: 10,
              paddingHorizontal: 9,
              paddingVertical: 5,
            }}
          >
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: isCur ? '#fff' : canInstant ? C.green : C.coralText }}>
              {labelAction}
            </Text>
          </View>
        </Pressable>
      );
    });
  };

  const renderGeneralRows = () => {
    const p = packOf(tl);
    const bw = bandWeeksOf(tl);
    const tw = totalWeeksOf(tl);
    const cs = p ? courseState(p, cp.dayDone, cp.startWeek, cp.skipTo, cp.testsPassed, isAdmin) : null;
    const curBand = p ? bandOfWeek(cs?.next?.week ?? cp.startWeek ?? 1, tl) : Math.max(0, Math.min(cp.placementBand ?? 0, 6));

    return CEFR_LEVELS.map((lv) => {
      const b = lv.band;
      const lo = bw[b];
      const chCount = lo !== undefined ? (bw[b + 1] ?? tw + 1) - lo : 0;
      const isCur = b === curBand;
      const canInstant = b < curBand || isAdmin;
      const labelAction = isCur
        ? (ko ? '현재 레벨' : 'Current')
        : canInstant
          ? (b > curBand && isAdmin ? (ko ? '바로 이동' : 'Move') : (ko ? '바로 내리기' : 'Step down'))
          : (ko ? '⚡ 점프 시험' : '⚡ Jump test');

      const onSelect = () => {
        if (isCur) {
          onClose();
          return;
        }
        if (canInstant) {
          const targetWeek = bw[b] ?? 1;
          set({
            level: CEFR_TO_STORE_LEVEL[Math.min(b, 6)],
            course: {
              ...s.course,
              [ckKey]: {
                ...cp,
                placementBand: b,
                placementLabel: bandLabel(tl, b, nl, 'conversation'),
                startWeek: targetWeek,
                skipTo: isAdmin && b > curBand ? Math.max(cp.skipTo, targetWeek) : Math.min(cp.skipTo, targetWeek),
                calib: [],
                calibAsked: false,
              },
            },
          });
          onClose();
          return;
        }
        onClose();
        if (p) nav.push({ name: 'dailySkip', week: bw[b] ?? 1 });
        else nav.push({ name: 'levelTest' });
      };

      return (
        <Pressable
          key={lv.cefr}
          onPress={onSelect}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isCur ? '#FFF5F2' : '#fff',
            borderRadius: 14,
            paddingHorizontal: 12,
            paddingVertical: 11,
            borderWidth: isCur ? 1.8 : 1,
            borderColor: isCur ? C.coral : C.lineSoft,
            marginBottom: 9,
          }}
        >
          <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: lv.bg, borderWidth: 1, borderColor: lv.color, marginRight: 10 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: lv.color }}>{lv.cefr}</Text>
          </View>
          <View style={{ flex: 1, marginRight: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.text }}>
                {ko ? `${lv.ko} · ${lv.en.split(' / ')[0]}` : lv.en}
              </Text>
              {isAdmin && chCount > 0 ? (
                <View style={{ backgroundColor: '#FFF0EC', borderWidth: 1, borderColor: '#F6C2BA', borderRadius: 999, paddingHorizontal: 7, paddingVertical: 1.5 }}>
                  <Text style={{ fontSize: 11, fontWeight: '800', color: C.coralText }}>
                    {ko ? `${chCount}챕터` : `${chCount} ch`}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2 }}>{lv.summary[nl]}</Text>
          </View>
          <View
            style={{
              backgroundColor: isCur ? C.coral : canInstant ? C.greenBg : C.coralSoft,
              borderRadius: 10,
              paddingHorizontal: 9,
              paddingVertical: 5,
            }}
          >
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: isCur ? '#fff' : canInstant ? C.green : C.coralText }}>
              {labelAction}
            </Text>
          </View>
        </Pressable>
      );
    });
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: 'rgba(30,20,20,0.48)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 18,
        }}
      >
        <Pressable
          onPress={(e) => e.stopPropagation?.()}
          style={{
            width: '100%',
            maxWidth: 460,
            maxHeight: '86%',
            backgroundColor: C.bg,
            borderRadius: 24,
            padding: 18,
            ...shadow,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="swap-vertical" size={22} color={C.coral} style={{ marginRight: 7 }} />
              <Text style={{ fontSize: 17.5, fontWeight: '800', color: C.text }}>
                {ko ? '내 레벨 변경 (올리기 / 내리기)' : 'Change My Level (Up / Down)'}
              </Text>
            </View>
            <RoundIcon name="close" size={30} onPress={onClose} />
          </View>
          <Text style={{ fontSize: 13, color: C.sub, lineHeight: 19, marginBottom: 14 }}>
            {ko
              ? '레슨이 너무 쉽거나 어렵다면 언제든 바꿀 수 있어요. 쉬운 단계는 바로 내려가고, 높은 단계는 점프 시험으로 올라가요.'
              : 'Too easy or too hard? Step down anytime instantly, or take a jump test to move up.'}
          </Text>
          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 420 }}>
            {examMapMode ? renderExamRows() : isExam ? renderEnExamRows() : renderGeneralRows()}
          </ScrollView>
          <View style={{ marginTop: 12 }}>
            <CTA
              label={ko ? '🎯 레벨 테스트로 내 실력 다시 찾기' : '🎯 Retake Level Test'}
              arrow={false}
              onPress={() => {
                onClose();
                nav.push({ name: 'levelTest' });
              }}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
