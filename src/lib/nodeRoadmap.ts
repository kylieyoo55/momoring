// Unified 6-Node Roadmap definition shared across all 5 languages (1 chapter = 45~60 min across 6 nodes + reward chest).
import type { NodeKind, NodeSessionProgress, NodeSpec } from './upgradeTypes';

export const CHAPTER_NODES: NodeSpec[] = [
  {
    index: 0,
    kind: 'learn_a',
    icon: 'school',
    sessions: 2,
    questionsPerSession: 7,
    titleKo: '개념 A',
    titleEn: 'Learn A',
    subKo: '문법 카드 + Group A 도입',
    subEn: 'Grammar card + Group A intro',
  },
  {
    index: 1,
    kind: 'practice_a',
    icon: 'barbell',
    sessions: 2,
    questionsPerSession: 8,
    titleKo: '드릴 A',
    titleEn: 'Practice A',
    subKo: '듣기 빈칸 + 밈 퀴즈',
    subEn: 'Listen blank + Meme quiz',
  },
  {
    index: 2,
    kind: 'learn_b',
    icon: 'school',
    sessions: 2,
    questionsPerSession: 7,
    titleKo: '개념 B',
    titleEn: 'Learn B',
    subKo: '문법 카드 + Group B 도입',
    subEn: 'Grammar card + Group B intro',
  },
  {
    index: 3,
    kind: 'practice_b',
    icon: 'barbell',
    sessions: 2,
    questionsPerSession: 8,
    titleKo: '드릴 B',
    titleEn: 'Practice B',
    subKo: '심화 훈련 + 5쌍 짝맞추기',
    subEn: 'Hard drill + 5-pair match',
  },
  {
    index: 4,
    kind: 'review',
    icon: 'shuffle',
    sessions: 2,
    questionsPerSession: 9,
    titleKo: '믹스 복습',
    titleEn: 'Mix Review',
    subKo: '챕터 전체 + 이전 챕터 20%',
    subEn: 'Full chapter + 20% prev words',
  },
  {
    index: 5,
    kind: 'story',
    icon: 'film',
    sessions: 1,
    questionsPerSession: 6,
    titleKo: '스토리 마무리',
    titleEn: 'Story Finale',
    subKo: '드라마 · 실전 대화 마무리',
    subEn: 'Drama & real dialogue finale',
  },
];

export const nodeSpecAt = (index: number): NodeSpec =>
  CHAPTER_NODES[Math.max(0, Math.min(index, CHAPTER_NODES.length - 1))];

export const nodeProgressKey = (ck: string, week: number, nodeIndex: number) =>
  `${ck}::ch${week}::n${nodeIndex}`;

export const chestProgressKey = (ck: string, week: number) =>
  `${ck}::ch${week}::chest`;

export const emptyNodeProgress: NodeSessionProgress = {
  completedSessions: 0,
  usedSignatures: [],
};

export function chapterCompletedNodeCount(
  nodeSessions: Record<string, NodeSessionProgress> | undefined,
  ck: string,
  week: number,
): number {
  if (!nodeSessions) return 0;
  return CHAPTER_NODES.filter((spec) => {
    const p = nodeSessions[nodeProgressKey(ck, week, spec.index)];
    return (p?.completedSessions ?? 0) >= spec.sessions;
  }).length;
}

export function isNodeCompleted(
  nodeSessions: Record<string, NodeSessionProgress> | undefined,
  ck: string,
  week: number,
  nodeIndex: number,
): boolean {
  const spec = nodeSpecAt(nodeIndex);
  const p = nodeSessions?.[nodeProgressKey(ck, week, nodeIndex)];
  return (p?.completedSessions ?? 0) >= spec.sessions;
}

export const NODE_KIND_COLORS: Record<NodeKind, { bg: string; ring: string; icon: string }> = {
  learn_a: { bg: '#FFF0EE', ring: '#FF6B7B', icon: '#E24A63' },
  practice_a: { bg: '#FFF5E6', ring: '#F59E0B', icon: '#D97706' },
  learn_b: { bg: '#F3EEFF', ring: '#8B5CF6', icon: '#7C3AED' },
  practice_b: { bg: '#ECFDF5', ring: '#10B981', icon: '#059669' },
  review: { bg: '#EEF6FF', ring: '#3B82F6', icon: '#2563EB' },
  story: { bg: '#FDF2F8', ring: '#EC4899', icon: '#DB2777' },
};
