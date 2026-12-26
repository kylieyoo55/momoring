// Momoring subscription tiers, PPP regional pricing, access-control guards, and Stripe checkout helper.
// No React or store imports here so any screen or store module can import this cleanly without cycles.
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import type { G, NL, TL } from '../content';

export type PlanType = 'free' | 'pro' | 'plus';
export type PricingTier = 'tier1' | 'kr' | 'tier2';
export type BillingCycle = 'monthly' | 'yearly';
export type CurriculumTrack = 'general' | 'exam';
export type PaywallReason = 'node' | 'track' | 'drama' | 'report' | 'language' | 'next_lesson' | 'mock' | 'upgrade';

export type SubscriptionState = {
  planType: PlanType;
  pricingTier: PricingTier;
  pricingTierManual?: boolean;
  billingCycle: BillingCycle;
  activeLanguage: TL | null;
  activeTrack: CurriculumTrack | null;
  lastLanguageChangedAt: string | null;
  stripeCustomerId: string | null;
  subscriptionStatus: string;
  /** Admin-only preview override to live-test Free / Pro / Plus paywalls without changing real billing. */
  simPlan?: PlanType | null;
};

export type TierPricing = {
  badge: G;
  currency: string;
  freeLabel: string;
  pro: { monthly: string; yearly: string; monthlyNote?: G; yearlySavingsPct: number };
  plus: { monthly: string; yearly: string; monthlyNote?: G; yearlySavingsPct: number };
};

export const PRICING_BY_TIER: Record<PricingTier, TierPricing> = {
  tier1: {
    badge: { ko: '해외 글로벌 (USD $)', en: 'Global (USD $)' },
    currency: 'USD',
    freeLabel: '$0',
    pro: { monthly: '$7.99', yearly: '$59.99', yearlySavingsPct: 37 },
    plus: { monthly: '$11.99', yearly: '$89.99', yearlySavingsPct: 37 },
  },
  kr: {
    badge: { ko: '대한민국 (KRW ₩)', en: 'Korea (KRW ₩)' },
    currency: 'KRW',
    freeLabel: '₩0',
    pro: { monthly: '₩8,900', yearly: '₩69,000', yearlySavingsPct: 35 },
    plus: { monthly: '₩12,900', yearly: '₩99,000', yearlySavingsPct: 36 },
  },
  tier2: {
    badge: { ko: '신흥시장 (USD $)', en: 'Emerging (USD $)' },
    currency: 'USD',
    freeLabel: '$0',
    pro: { monthly: '$2.99', yearly: '$24.99', monthlyNote: { ko: '인도네시아 참고: 49,000 IDR', en: 'ID ref: 49,000 IDR' }, yearlySavingsPct: 30 },
    plus: { monthly: '$4.99', yearly: '$39.99', monthlyNote: { ko: '인도네시아 참고: 79,000 IDR', en: 'ID ref: 79,000 IDR' }, yearlySavingsPct: 33 },
  },
};

const TIER2_TZ = /Jakarta|Makassar|Jayapura|Bangkok|Ho_Chi_Minh|Saigon|Manila|Istanbul|Kuala_Lumpur|Yangon|Phnom_Penh|Vientiane|Lagos|Nairobi|Cairo|Johannesburg|Casablanca|Warsaw|Bucharest|Budapest|Prague|Sofia|Belgrade|Kiev|Kyiv|Almaty|Tashkent|Karachi|Dhaka|Kolkata|Mumbai/i;
const KR_TZ = /Seoul/i;

/** Infers PPP pricing tier strictly from actual device timezone/region so overseas users see USD ($) regardless of UI language. */
export function detectPricingTier(): PricingTier {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    if (tz) {
      if (KR_TZ.test(tz)) return 'kr';
      if (TIER2_TZ.test(tz)) return 'tier2';
      return 'tier1'; // Global (US, NZ, AU, CA, EU, JP, etc.) -> USD ($)
    }
  } catch { /* ignore */ }
  return 'tier1';
}

export function defaultSubscription(): SubscriptionState {
  return {
    planType: 'free',
    pricingTier: detectPricingTier(),
    pricingTierManual: false,
    billingCycle: 'monthly',
    activeLanguage: null,
    activeTrack: null,
    lastLanguageChangedAt: null,
    stripeCustomerId: null,
    subscriptionStatus: 'inactive',
    simPlan: null,
  };
}

/** Active plan used for UI gating (admins can preview Free/Pro/Plus via `simPlan`). */
export function effectivePlan(sub: SubscriptionState, isAdmin = false): PlanType {
  if (isAdmin && sub.simPlan) return sub.simPlan;
  return sub.planType;
}

/** True only when the user is a real admin NOT previewing a lower tier. */
export const isUnrestrictedAdmin = (sub: SubscriptionState, isAdmin = false) => isAdmin && !sub.simPlan;

const DAY_MS = 24 * 60 * 60 * 1000;

/** ① Language change rule: Free = locked after initial choice; Pro/Plus = once every 30 days. */
export function canChangeLanguage(
  sub: SubscriptionState,
  isAdmin = false,
): { allowed: boolean; reason?: 'free_locked' | 'cooldown'; daysLeft: number } {
  if (isUnrestrictedAdmin(sub, isAdmin)) return { allowed: true, daysLeft: 0 };
  const plan = effectivePlan(sub, isAdmin);
  if (plan === 'free') {
    if (!sub.activeLanguage) return { allowed: true, daysLeft: 0 };
    return { allowed: false, reason: 'free_locked', daysLeft: 0 };
  }
  if (!sub.lastLanguageChangedAt) return { allowed: true, daysLeft: 0 };
  const elapsed = (Date.now() - new Date(sub.lastLanguageChangedAt).getTime()) / DAY_MS;
  if (elapsed >= 30) return { allowed: true, daysLeft: 0 };
  return { allowed: false, reason: 'cooldown', daysLeft: Math.max(1, Math.ceil(30 - elapsed)) };
}

/** ② Track rule: Plus = both General & Exam; Free/Pro = single selected track (Exam includes all exam variants). */
export function canAccessTrack(sub: SubscriptionState, track: CurriculumTrack, isAdmin = false): boolean {
  if (isUnrestrictedAdmin(sub, isAdmin)) return true;
  if (effectivePlan(sub, isAdmin) === 'plus') return true;
  return !sub.activeTrack || sub.activeTrack === track;
}

/** ② Chapter node rule: Free = first 2 nodes per chapter (`nodeIndex < 2`); Pro = selected track; Plus = all. */
export function canAccessNode(sub: SubscriptionState, nodeIndex: number, track: CurriculumTrack, isAdmin = false): boolean {
  if (isUnrestrictedAdmin(sub, isAdmin)) return true;
  const plan = effectivePlan(sub, isAdmin);
  if (plan === 'plus') return true;
  if (plan === 'pro') return canAccessTrack(sub, track, isAdmin);
  return nodeIndex < 2 && canAccessTrack(sub, track, isAdmin);
}

/** ③ Drama rule: Free = first 2 overall; Pro = first 5 per situation; Plus = 100% open. */
export function canAccessDramaScenario(
  sub: SubscriptionState,
  scenarioIndex: number,
  scenarioIndexInSituation: number,
  isAdmin = false,
): boolean {
  if (isUnrestrictedAdmin(sub, isAdmin)) return true;
  const plan = effectivePlan(sub, isAdmin);
  if (plan === 'plus') return true;
  if (plan === 'pro') return scenarioIndexInSituation < 5;
  return scenarioIndex < 2;
}

/** ④ Weekly Parent Report rule: Free = locked; Pro/Plus = unlocked. */
export function canAccessParentReport(sub: SubscriptionState, isAdmin = false): boolean {
  if (isUnrestrictedAdmin(sub, isAdmin)) return true;
  const plan = effectivePlan(sub, isAdmin);
  return plan === 'pro' || plan === 'plus';
}

/** ⑤ Mock test rule: Free = #1 only; Pro = all when Exam track is active (else #1); Plus = all 50 sets unlimited. */
export function canAccessMockTest(sub: SubscriptionState, setNum: number, isAdmin = false): boolean {
  if (isUnrestrictedAdmin(sub, isAdmin)) return true;
  const plan = effectivePlan(sub, isAdmin);
  if (plan === 'plus') return true;
  if (plan === 'pro') return setNum === 1 || canAccessTrack(sub, 'exam', isAdmin);
  return setNum === 1;
}

export function recommendedPlanFor(sub: SubscriptionState, reason?: PaywallReason, isAdmin = false): 'pro' | 'plus' {
  if (reason === 'track') return 'plus';
  return effectivePlan(sub, isAdmin) === 'pro' ? 'plus' : 'pro';
}

export function paywallMessage(reason: PaywallReason | undefined, sub: SubscriptionState, nl: NL, isAdmin = false): string {
  const plan = effectivePlan(sub, isAdmin);
  const ko = nl === 'ko';
  switch (reason) {
    case 'node':
    case 'next_lesson':
      return plan === 'free'
        ? (ko ? '무료 플랜은 각 챕터의 첫 2개 노드만 열려 있어요. 계속 공부하려면 Pro 이상으로 업그레이드해 주세요!' : 'Free includes the first 2 nodes per chapter. Upgrade to Pro to keep learning!')
        : (ko ? '선택하지 않은 트랙의 레슨이에요. Plus로 업그레이드하면 일상회화+시험반을 모두 열 수 있어요!' : 'This lesson belongs to the other track. Upgrade to Plus for both General & Exam tracks!');
    case 'track':
      return ko
        ? 'Pro는 일상회화 또는 시험반 중 1개 트랙만 열려요. Plus로 업그레이드하면 두 트랙을 모두 이용할 수 있어요!'
        : 'Pro includes 1 track (General OR Exam). Upgrade to Plus to unlock both tracks!';
    case 'drama':
      return plan === 'free'
        ? (ko ? '무료 플랜은 드라마 첫 2개 시나리오만 열려 있어요. Pro는 상황별 5개, Plus는 전체 100% 오픈!' : 'Free includes the first 2 drama scenarios. Pro unlocks 5 per situation; Plus unlocks all 100%!')
        : (ko ? 'Pro는 상황별 5개 시나리오까지 열려 있어요. Plus로 업그레이드하면 모든 드라마를 100% 볼 수 있어요!' : 'Pro includes 5 scenarios per situation. Upgrade to Plus for 100% full access!');
    case 'report':
      return ko
        ? '주간 부모님 학습 리포트는 Pro · Plus 플랜에서 제공됩니다!'
        : 'Weekly Parent Reports are included with Pro and Plus plans!';
    case 'language':
      return plan === 'free'
        ? (ko ? '무료 플랜은 초기 선택 언어만 학습할 수 있어요. Pro 이상이면 월 1회 언어를 바꿀 수 있어요!' : 'Free is locked to your initial language. Upgrade to Pro or Plus to switch once a month!')
        : (ko ? '학습 언어는 월 1회(30일마다) 변경할 수 있어요.' : 'You can switch your learning language once every 30 days.');
    case 'mock':
      return plan === 'free'
        ? (ko ? '무료 플랜은 모의고사 1회만 체험할 수 있어요. Pro 이상으로 업그레이드해 전체 모의고사를 열어 보세요!' : 'Free includes Mock Test #1 only. Upgrade to Pro or Plus to unlock all mock exams!')
        : (ko ? '선택하지 않은 시험반 모의고사예요. Plus로 업그레이드하면 모든 레벨·모의고사 50회가 무제한 열려요!' : 'Upgrade to Plus to unlock all 50 mock tests across every track and level!');
    default:
      return ko
        ? '내 학습 목표에 맞는 플랜을 선택하고 모든 콘텐츠를 자유롭게 열어 보세요!'
        : 'Choose the best plan for your language journey.';
  }
}

export function planLabel(plan: PlanType): string {
  return plan === 'plus' ? 'Plus' : plan === 'pro' ? 'Pro' : 'Free';
}

export function stripePriceId(tier: PricingTier, plan: 'pro' | 'plus', cycle: BillingCycle): string | undefined {
  const key = `EXPO_PUBLIC_STRIPE_PRICE_${tier.toUpperCase()}_${plan.toUpperCase()}_${cycle.toUpperCase()}`;
  return (process.env as Record<string, string | undefined>)[key];
}

export async function startStripeCheckout(params: {
  mode?: 'checkout' | 'portal';
  plan: 'pro' | 'plus';
  pricingTier: PricingTier;
  billingCycle: BillingCycle;
  userId?: string;
  email?: string;
  accessToken?: string;
  stripeCustomerId?: string | null;
}): Promise<{ ok: boolean; configured: boolean; error?: string }> {
  const endpoint = process.env.EXPO_PUBLIC_STRIPE_CHECKOUT_URL;
  if (!endpoint) return { ok: false, configured: false };
  const priceId = stripePriceId(params.pricingTier, params.plan, params.billingCycle);
  if (params.mode !== 'portal' && !priceId) {
    return {
      ok: false,
      configured: true,
      error: `Missing Price ID for ${params.pricingTier}/${params.plan}/${params.billingCycle}`,
    };
  }
  const returnUrl =
    Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.origin : 'momoring://';
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (params.accessToken) headers.Authorization = `Bearer ${params.accessToken}`;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        mode: params.mode ?? 'checkout',
        priceId,
        plan: params.plan,
        pricingTier: params.pricingTier,
        billingCycle: params.billingCycle,
        userId: params.userId,
        email: params.email,
        stripeCustomerId: params.stripeCustomerId,
        returnUrl,
      }),
    });
    if (!res.ok) return { ok: false, configured: true, error: `HTTP ${res.status}` };
    const data = (await res.json()) as { url?: string };
    if (!data.url) return { ok: false, configured: true, error: 'Missing checkout URL' };
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.location.href = data.url;
    else await WebBrowser.openBrowserAsync(data.url);
    return { ok: true, configured: true };
  } catch (e) {
    return { ok: false, configured: true, error: (e as Error).message };
  }
}
