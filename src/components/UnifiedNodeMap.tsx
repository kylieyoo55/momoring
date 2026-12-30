// Single Unified Node Map used across ALL 5 languages and ALL levels (Beginner/Intro ~ Advanced, General & Exam).
// - Original 6-Node design + Segmented Circular Progress Ring (분할형 원형 진행 바)
// - Consistent Light Pink Momoring Theme
// - Language mascots (Panda · Shiba · Wombat · Flamingo · Komodo) swapped purely via data (`MASCOT_BY_LANG`).
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import type { NL, TL } from '../content';
import type { ImgKey } from '../images';
import { NODE_KIND_COLORS } from '../lib/nodeRoadmap';
import type { LangCode, NodeKind } from '../lib/upgradeTypes';
import { C, shadow } from '../theme';
import { Img, Tap } from '../ui';

export interface UnifiedMapNode {
  id: string;
  index: number;
  kind: NodeKind;
  icon?: 'book' | 'extension-puzzle' | 'chatbubble-ellipses' | 'flash' | 'compass' | 'film' | 'school' | 'barbell' | 'shuffle' | 'trophy';
  title: string;
  subtitle?: string;
  completedSegments: number;
  totalSegments: number;
  isCurrent: boolean;
  isDone: boolean;
  isLocked: boolean;
  planLocked?: boolean;
  planBadge?: string;
  onPress?: () => void;
}

export interface UnifiedRewardChest {
  unlocked: boolean;
  claimed: boolean;
  onClaim: () => void;
}

/** Pure data-driven mascot & pastel macaron node config for all 5 languages. */
export const MASCOT_BY_LANG: Record<
  LangCode,
  { hopImg: ImgKey; macs: [ImgKey, ImgKey, ImgKey, ImgKey, ImgKey, ImgKey]; nameKo: string; nameEn: string; pathActive: string; pathIdle: string; ringAccent: string }
> = {
  zh: { hopImg: 'panda_cheer', macs: ['mac_1', 'mac_2', 'mac_3', 'mac_4', 'mac_5', 'mac_6'], nameKo: '판다', nameEn: 'Panda', pathActive: '#FF7D8B', pathIdle: '#F4D5D8', ringAccent: '#FF6B7B' },
  ja: { hopImg: 'ja_shiba_hop', macs: ['ja_mac_1', 'ja_mac_2', 'ja_mac_3', 'ja_mac_4', 'ja_mac_5', 'ja_mac_6'], nameKo: '시바', nameEn: 'Shiba', pathActive: '#FF7D8B', pathIdle: '#F4D5D8', ringAccent: '#FF6B7B' },
  en: { hopImg: 'en_quokka_hop', macs: ['en_mac_1', 'en_mac_2', 'en_mac_3', 'en_mac_4', 'en_mac_5', 'en_mac_6'], nameKo: '쿼카', nameEn: 'Quokka', pathActive: '#FF7D8B', pathIdle: '#F4D5D8', ringAccent: '#FF6B7B' },
  tr: { hopImg: 'tr_flamingo_hop', macs: ['tr_mac_1', 'tr_mac_2', 'tr_mac_3', 'tr_mac_4', 'tr_mac_5', 'tr_mac_6'], nameKo: '플라밍고', nameEn: 'Flamingo', pathActive: '#FF7D8B', pathIdle: '#F4D5D8', ringAccent: '#FF6B7B' },
  id: { hopImg: 'id_dragon_hop', macs: ['id_mac_1', 'id_mac_2', 'id_mac_3', 'id_mac_4', 'id_mac_5', 'id_mac_6'], nameKo: '코모도', nameEn: 'Komodo', pathActive: '#FF7D8B', pathIdle: '#F4D5D8', ringAccent: '#FF6B7B' },
};

const NODE_KINDS: NodeKind[] = ['learn_a', 'practice_a', 'learn_b', 'practice_b', 'review', 'story'];

export function nodeKindForIndex(index: number): NodeKind {
  return NODE_KINDS[index % NODE_KINDS.length];
}

const MASCOT_W = 66;
const RING_SIZE = 114;
const STROKE = 5.5;
const RADIUS = (RING_SIZE - STROKE) / 2;
const ROW_H = 156;
const MAP_TOP = 82;

/** Hopping language mascot standing on the learner's current node. */
function HoppingMascot({ lang }: { lang: LangCode }) {
  const cfg = MASCOT_BY_LANG[lang];
  const [v] = useState(() => new Animated.Value(0));
  const [pop] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true }).start();
    const l = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 420, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 420, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.delay(700),
      ]),
    );
    l.start();
    return () => l.stop();
  }, [v, pop]);

  return (
    <Animated.View
      pointerEvents="none"
      style={{ transform: [{ scale: pop }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] }}
    >
      <Img k={cfg.hopImg} width={MASCOT_W} />
    </Animated.View>
  );
}

/** Gentle pulse animation on the active node. */
function ActivePulse({ on, children }: { on: boolean; children: React.ReactNode }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!on) return;
    const l = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 820, useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 820, useNativeDriver: true }),
      ]),
    );
    l.start();
    return () => l.stop();
  }, [on, v]);
  return (
    <Animated.View style={{ transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] }) }] }}>
      {children}
    </Animated.View>
  );
}

/** Polar-to-Cartesian helper for segmented SVG progress arcs. */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

/** Segmented Circular Progress Ring (분할형 원형 진행 바) around each node icon. */
function SegmentedRing({
  total,
  completed,
  activeColor,
  trackColor,
}: {
  total: number;
  completed: number;
  activeColor: string;
  trackColor: string;
}) {
  const cx = RING_SIZE / 2;
  const cy = RING_SIZE / 2;
  const segs = Math.max(1, Math.min(6, total));
  const doneCount = Math.max(0, Math.min(segs, completed));

  if (segs === 1) {
    return (
      <Svg width={RING_SIZE} height={RING_SIZE} style={{ position: 'absolute' }}>
        <Circle cx={cx} cy={cy} r={RADIUS} stroke={doneCount >= 1 ? activeColor : trackColor} strokeWidth={STROKE} fill="none" />
      </Svg>
    );
  }

  const gapDeg = segs >= 5 ? 10 : segs >= 3 ? 12 : 16;
  const sweep = (360 - segs * gapDeg) / segs;

  return (
    <Svg width={RING_SIZE} height={RING_SIZE} style={{ position: 'absolute' }}>
      {Array.from({ length: segs }, (_, idx) => {
        const start = idx * (sweep + gapDeg) + gapDeg / 2;
        const end = start + sweep;
        const filled = idx < doneCount;
        return (
          <Path
            key={idx}
            d={arcPath(cx, cy, RADIUS, start, end)}
            stroke={filled ? activeColor : trackColor}
            strokeWidth={STROKE}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </Svg>
  );
}

function UnifiedNodeBadge({
  node,
  lang,
}: {
  node: UnifiedMapNode;
  lang: LangCode;
}) {
  const langCfg = MASCOT_BY_LANG[lang];
  const macKey = langCfg.macs[node.index % 6];
  const macWidth = node.index % 6 === 5 ? 96 : 90;
  const clampedDone = Math.min(node.totalSegments, Math.max(0, node.completedSegments));
  const activeRing = node.isDone ? C.green : node.planLocked ? '#FF8F9A' : node.isLocked ? '#DDD0CC' : langCfg.ringAccent;
  const trackRing = node.isLocked || node.planLocked ? '#F2E4E4' : '#FCE0E3';

  return (
    <Tap onPress={node.onPress} style={{ alignItems: 'center', width: 168 }}>
      <View style={{ width: RING_SIZE, height: RING_SIZE, alignItems: 'center', justifyContent: 'center' }}>
        <SegmentedRing
          total={node.totalSegments}
          completed={clampedDone}
          activeColor={activeRing}
          trackColor={trackRing}
        />

        {/* Jalan Korea pastel macaron node logo */}
        <View style={{ opacity: node.isLocked && !node.planLocked ? 0.56 : 1, alignItems: 'center', justifyContent: 'center' }}>
          <Img k={macKey} width={macWidth} fit="contain" />
        </View>

        {/* Cute floating node role chip (top-left) */}
        {node.icon ? (
          <View
            style={{
              position: 'absolute',
              left: 4,
              top: 4,
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: NODE_KIND_COLORS[node.kind].bg,
              borderWidth: 1.5,
              borderColor: node.isDone ? C.greenLine : NODE_KIND_COLORS[node.kind].ring,
              alignItems: 'center',
              justifyContent: 'center',
              ...shadow,
            }}
          >
            <Ionicons
              name={node.icon}
              size={13}
              color={node.isDone ? C.green : NODE_KIND_COLORS[node.kind].icon}
            />
          </View>
        ) : null}

        {node.isDone ? (
          <Ionicons
            name="checkmark-circle"
            size={26}
            color={C.green}
            style={{ position: 'absolute', right: 4, top: 4, backgroundColor: '#fff', borderRadius: 13 }}
          />
        ) : null}

        {node.isLocked || node.planLocked ? (
          <View
            style={{
              position: 'absolute',
              right: 4,
              top: 4,
              width: 26,
              height: 26,
              borderRadius: 13,
              backgroundColor: '#fff',
              alignItems: 'center',
              justifyContent: 'center',
              ...shadow,
            }}
          >
            <Ionicons
              name="lock-closed"
              size={14}
              color={node.planLocked ? '#E24A63' : '#A39492'}
            />
          </View>
        ) : null}

        {/* Bottom segmented progress pill (e.g. 1/2, 2/2, PRO) */}
        <View
          style={{
            position: 'absolute',
            bottom: -4,
            backgroundColor: node.planLocked
              ? '#FF6B7B'
              : node.isDone
                ? C.green
                : node.isCurrent
                  ? C.coral
                  : '#fff',
            borderWidth: 1.5,
            borderColor: node.planLocked
              ? '#FF6B7B'
              : node.isDone
                ? C.green
                : node.isCurrent
                  ? C.coral
                  : '#F1DCE0',
            borderRadius: 999,
            paddingHorizontal: 8,
            paddingVertical: 1.5,
          }}
        >
          <Text
            style={{
              fontSize: 10.5,
              fontWeight: '800',
              color: node.planLocked || node.isDone || node.isCurrent ? '#fff' : C.sub,
            }}
          >
            {node.planLocked ? (node.planBadge ?? 'PRO') : `${clampedDone}/${node.totalSegments}`}
          </Text>
        </View>
      </View>

      <Text
        numberOfLines={2}
        style={{
          fontSize: 13.5,
          fontWeight: node.isCurrent ? '800' : '700',
          color: node.isCurrent ? C.coralText : node.isLocked || node.planLocked ? C.sub : C.text,
          textAlign: 'center',
          marginTop: 8,
        }}
      >
        {node.title}
      </Text>
      {node.subtitle ? (
        <Text numberOfLines={1} style={{ fontSize: 11, color: C.sub, textAlign: 'center', marginTop: 1 }}>
          {node.subtitle}
        </Text>
      ) : null}
    </Tap>
  );
}

/** Unified winding 6-node roadmap component — ONLY map renderer used across the entire Momoring app. */
export function UnifiedNodeMap({
  tl,
  nodes,
  nl,
  rewardChest,
}: {
  tl: TL | null;
  nodes: UnifiedMapNode[];
  nl: NL;
  rewardChest?: UnifiedRewardChest;
}) {
  const lang: LangCode = tl === 'ja' || tl === 'en' || tl === 'tr' || tl === 'id' ? tl : 'zh';
  const langCfg = MASCOT_BY_LANG[lang];
  const ko = nl === 'ko';
  const [w, setW] = useState(0);
  const H = MAP_TOP + nodes.length * ROW_H + 16;
  const pos = (i: number) => ({
    x: w * (i % 2 ? (w > 600 ? 0.66 : 0.7) : (w > 600 ? 0.34 : 0.3)),
    y: MAP_TOP + i * ROW_H + 38,
  });

  return (
    <View>
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginHorizontal: 12, height: H }}>
        {w > 0 ? (
          <Svg width={w} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
            {nodes.slice(0, -1).map((n, i) => {
              const a = pos(i);
              const b = pos(i + 1);
              const mx = (a.x + b.x) / 2;
              return (
                <Path
                  key={n.id}
                  d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`}
                  stroke={n.isDone ? langCfg.pathActive : langCfg.pathIdle}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  fill="none"
                />
              );
            })}
          </Svg>
        ) : null}

        {w > 0
          ? nodes.map((n, i) => {
              const pt = pos(i);
              return (
                <View
                  key={n.id}
                  style={{ position: 'absolute', top: pt.y - 58, left: pt.x - 84, width: 168, alignItems: 'center' }}
                >
                  {n.isCurrent ? (
                    <View pointerEvents="none" style={{ position: 'absolute', top: -50, left: (168 - MASCOT_W) / 2, zIndex: 5 }}>
                      <HoppingMascot lang={lang} />
                    </View>
                  ) : null}
                  <ActivePulse on={n.isCurrent && !n.planLocked}>
                    <UnifiedNodeBadge node={n} lang={lang} />
                  </ActivePulse>
                </View>
              );
            })
          : null}
      </View>

      {rewardChest ? (
        <View style={{ alignItems: 'center', marginBottom: 14 }}>
          <Tap onPress={rewardChest.unlocked && !rewardChest.claimed ? rewardChest.onClaim : undefined} style={{ alignItems: 'center' }}>
            <View
              style={{
                width: 74,
                height: 74,
                borderRadius: 22,
                backgroundColor: rewardChest.claimed ? '#EEF8F1' : rewardChest.unlocked ? '#FFF4D6' : '#F6ECEE',
                borderWidth: 2,
                borderColor: rewardChest.claimed ? C.greenLine : rewardChest.unlocked ? '#F59E0B' : '#EAD5D9',
                alignItems: 'center',
                justifyContent: 'center',
                ...shadow,
              }}
            >
              <Ionicons
                name={rewardChest.claimed ? 'checkmark-circle' : 'gift'}
                size={34}
                color={rewardChest.claimed ? C.green : rewardChest.unlocked ? '#D97706' : '#B59EA2'}
              />
            </View>
            <Text
              style={{
                fontSize: 12.5,
                fontWeight: '800',
                color: rewardChest.claimed ? C.green : rewardChest.unlocked ? '#B45309' : C.sub,
                marginTop: 6,
              }}
            >
              {rewardChest.claimed
                ? ko ? '보상 상자 수령 완료!' : 'Reward claimed!'
                : rewardChest.unlocked
                  ? ko ? '🎁 보상 상자 열기 (+50 XP)' : '🎁 Open reward chest (+50 XP)'
                  : ko ? '최종 보상 상자 (6레슨 완료 시)' : 'Chapter Chest (finish 6 lessons)'}
            </Text>
          </Tap>
        </View>
      ) : null}
    </View>
  );
}
