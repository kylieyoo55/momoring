// Unified 6-Node / 15-Session Roadmap shared across ALL 5 languages & BOTH General and Exam tracks.
// Total per chapter: 3 + 3 + 3 + 3 + 2 + 1 = 15 sessions (366 Qs + 2 Grammar Mini-Cards + 1 Real Dialogue ≈ 90–105 min, ~6–8 min/session).
import type { NodeKind, NodeSessionProgress, NodeSpec } from './upgradeTypes';

export const CHAPTER_NODES: NodeSpec[] = [
  {
    index: 0,
    kind: 'learn_a',
    icon: 'book',
    sessions: 3,
    questionsPerSession: 24,
    titleKo: '개념 A',
    titleEn: 'Learn A',
    subKo: '문법 카드 · S1 단어 → S2 듣기 → S3 빈칸 (3세션)',
    subEn: 'Grammar tip · S1 Vocab → S2 Listen → S3 Blank',
  },
  {
    index: 1,
    kind: 'practice_a',
    icon: 'extension-puzzle',
    sessions: 3,
    questionsPerSession: 24,
    titleKo: '드릴 A',
    titleEn: 'Practice A',
    subKo: 'S1 듣기빈칸 → S2 조립 → S3 실전+짝맞추기 (3세션)',
    subEn: 'S1 Listen → S2 Build → S3 No-hint + Match',
  },
  {
    index: 2,
    kind: 'learn_b',
    icon: 'chatbubble-ellipses',
    sessions: 3,
    questionsPerSession: 24,
    titleKo: '개념 B',
    titleEn: 'Learn B',
    subKo: '문법 카드 · S1 단어 → S2 듣기 → S3 빈칸 (3세션)',
    subEn: 'Grammar tip · S1 Vocab → S2 Listen → S3 Blank',
  },
  {
    index: 3,
    kind: 'practice_b',
    icon: 'flash',
    sessions: 3,
    questionsPerSession: 24,
    titleKo: '드릴 B',
    titleEn: 'Practice B',
    subKo: 'S1 듣기빈칸 → S2 조립 → S3 실전+짝맞추기 (3세션)',
    subEn: 'S1 Listen → S2 Build → S3 No-hint + Match',
  },
  {
    index: 4,
    kind: 'review',
    icon: 'compass',
    sessions: 2,
    questionsPerSession: 27,
    titleKo: '믹스 복습',
    titleEn: 'Mix Review',
    subKo: '챕터 전체 + 이전 챕터 25% 믹스 (2세션)',
    subEn: 'Chapter + 25% previous chapter (2 sessions)',
  },
  {
    index: 5,
    kind: 'story',
    icon: 'film',
    sessions: 1,
    questionsPerSession: 24,
    titleKo: '실전 대화',
    titleEn: 'Real Dialogue',
    subKo: '상황 드라마 자동재생 + 역할극 완성 (1편)',
    subEn: 'Auto-play dialogue + roleplay finish (1 scene)',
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
