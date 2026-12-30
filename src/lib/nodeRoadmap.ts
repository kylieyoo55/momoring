// Unified 6-Lesson Roadmap definition shared across all 5 languages (each session = ~10~15 min of active study).
import type { NodeKind, NodeSessionProgress, NodeSpec } from './upgradeTypes';

export const CHAPTER_NODES: NodeSpec[] = [
  {
    index: 0,
    kind: 'learn_a',
    icon: 'school',
    sessions: 2,
    questionsPerSession: 24,
    titleKo: '개념 A',
    titleEn: 'Learn A',
    subKo: '문법·단어 워밍업 + 24문항 (약 10~12분)',
    subEn: 'Grammar & vocab intro + 24 Qs (~10–12m)',
  },
  {
    index: 1,
    kind: 'practice_a',
    icon: 'barbell',
    sessions: 2,
    questionsPerSession: 26,
    titleKo: '드릴 A',
    titleEn: 'Practice A',
    subKo: '청해·문장 조립·밈 퀴즈 26문항 (약 12~14분)',
    subEn: 'Listening, sentence build & memes (~12–14m)',
  },
  {
    index: 2,
    kind: 'learn_b',
    icon: 'school',
    sessions: 2,
    questionsPerSession: 24,
    titleKo: '개념 B',
    titleEn: 'Learn B',
    subKo: '문법·단어 워밍업 + 24문항 (약 10~12분)',
    subEn: 'Grammar & vocab intro + 24 Qs (~10–12m)',
  },
  {
    index: 3,
    kind: 'practice_b',
    icon: 'barbell',
    sessions: 2,
    questionsPerSession: 26,
    titleKo: '드릴 B',
    titleEn: 'Practice B',
    subKo: '심화 문장 조립 + 5쌍 짝맞추기 (약 12~14분)',
    subEn: 'Hard sentence build & 5-pair match (~12–14m)',
  },
  {
    index: 4,
    kind: 'review',
    icon: 'shuffle',
    sessions: 2,
    questionsPerSession: 28,
    titleKo: '믹스 복습',
    titleEn: 'Mix Review',
    subKo: '챕터 전체 + 이전 챕터 28문항 (약 13~15분)',
    subEn: 'Full + prev chapter 28 Qs (~13–15m)',
  },
  {
    index: 5,
    kind: 'story',
    icon: 'film',
    sessions: 1,
    questionsPerSession: 24,
    titleKo: '스토리 마무리',
    titleEn: 'Story Finale',
    subKo: '실전 청해·문장 완성 24문항 (약 10~13분)',
    subEn: 'Real dialogue & mastery 24 Qs (~10–13m)',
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
