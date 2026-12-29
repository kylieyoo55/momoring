// Soft pastel light-pink Momoring Plans pricing screen matching the flamingo mascot theme.
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LANGS } from '../content';
import {
  PRICING_BY_TIER,
  paywallMessage,
  recommendedPlanFor,
  startStripeCheckout,
  type BillingCycle,
  type PaywallReason,
  type PlanType,
  type PricingTier,
} from '../lib/accessControl';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { useStore, useSubscription } from '../store';
import { Img, showToast } from '../ui';

const BG = '#FFF5F5';
const CORAL = '#FF6B7B';
const CORAL_DARK = '#E24A63';
const TEXT = '#322624';
const SUB = '#7B6966';

function CheckRow({ text, muted = false }: { text: string; muted?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 7 }}>
      <Ionicons name="checkmark" size={16} color={muted ? '#B8A6A4' : CORAL} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={{ flex: 1, fontSize: 13.5, lineHeight: 19, color: muted ? '#6E5E5C' : TEXT, fontWeight: '500' }}>{text}</Text>
    </View>
  );
}

export function PricingScreen({ reason, recommended }: { reason?: PaywallReason; recommended?: 'pro' | 'plus' }) {
  const { s } = useStore();
  const { sub, setSub, isAdmin, plan: currentPlan, trialActive, trialDaysLeft } = useSubscription();
  const { session, getIdToken } = useAuth();
  const nav = useNav();
  const ins = useSafeAreaInsets();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';

  const defaultRec = recommended ?? recommendedPlanFor(sub, reason, isAdmin);
  const [selected, setSelected] = useState<PlanType>(defaultRec);
  const [cycle, setCycle] = useState<BillingCycle>(sub.billingCycle ?? 'yearly');
  const [tierView, setTierView] = useState<PricingTier>(sub.pricingTier);
  const [busy, setBusy] = useState(false);

  const tier = isAdmin ? tierView : sub.pricingTier;
  const pricing = PRICING_BY_TIER[tier];
  const exams = s.tl ? LANGS[s.tl].exams.map((e) => e.label) : [];
  const proTrackLine =
    exams.length >= 2
      ? (ko ? `1개 트랙 전체 오픈 (일상회화 OR 시험반 · ${exams.join(' + ')} 모두 포함)` : `Full curriculum: 1 track (General OR Exam · incl. ${exams.join(' & ')})`)
      : exams.length === 1
        ? (ko ? `1개 트랙 전체 오픈 (일상회화 OR ${exams[0]} 시험반)` : `Full curriculum: 1 track (General OR ${exams[0]} Exam)`)
        : (ko ? '1개 트랙 전체 오픈 (일상회화 OR 해당 언어 시험반 전체)' : 'Full curriculum: 1 track (General OR Exam · all exams for your language)');
  const proPrice = cycle === 'yearly' ? pricing.pro.yearly : pricing.pro.monthly;
  const plusPrice = cycle === 'yearly' ? pricing.plus.yearly : pricing.plus.monthly;
  const proNote = cycle === 'monthly' ? pricing.pro.monthlyNote?.[nl] : undefined;
  const plusNote = cycle === 'monthly' ? pricing.plus.monthlyNote?.[nl] : undefined;

  const onContinue = async () => {
    if (selected === 'free') {
      nav.back();
      return;
    }
    setBusy(true);
    try {
      const idToken = await getIdToken();
      const res = await startStripeCheckout({
        mode: sub.subscriptionStatus === 'active' && sub.stripeCustomerId ? 'portal' : 'checkout',
        plan: selected,
        pricingTier: tier,
        billingCycle: cycle,
        userId: session?.user.id,
        email: session?.user.email,
        accessToken: idToken ?? session?.access_token,
        stripeCustomerId: sub.stripeCustomerId,
      });
      if (res.ok) return;
      if (!res.configured) {
        if (isAdmin || __DEV__) {
          setSub({
            planType: selected,
            billingCycle: cycle,
            pricingTier: tier,
            subscriptionStatus: 'active',
            simPlan: isAdmin ? selected : null,
          });
          showToast(
            ko
              ? `${selected === 'plus' ? 'Plus' : 'Pro'} 플랜으로 전환했어요! (테스트 모드 · Stripe 연결 전)`
              : `Switched to ${selected === 'plus' ? 'Plus' : 'Pro'} (preview mode before Stripe setup)`,
          );
          nav.back();
          return;
        }
        showToast(
          ko
            ? '결제 연동 준비 중이에요. 잠시 후 다시 시도해 주세요.'
            : 'Checkout is being set up. Please try again shortly.',
        );
      } else {
        showToast(ko ? `결제 창을 열지 못했어요: ${res.error ?? ''}` : `Could not open checkout: ${res.error ?? ''}`);
      }
    } finally {
      setBusy(false);
    }
  };

  const cardStyle = (p: PlanType) => {
    const active = selected === p;
    return {
      backgroundColor: '#FFFFFF',
      borderRadius: 22,
      padding: 18,
      marginBottom: 13,
      borderWidth: active ? 2.5 : 1.5,
      borderColor: active ? CORAL : '#F3DFE0',
      shadowColor: '#E59AA3',
      shadowOpacity: active ? 0.24 : 0.12,
      shadowRadius: active ? 14 : 8,
      shadowOffset: { width: 0, height: 6 },
      elevation: active ? 4 : 2,
    } as const;
  };

  const ctaText =
    selected === 'free'
      ? ko ? '무료로 계속하기' : 'Continue Free'
      : !trialActive && selected === currentPlan && !isAdmin
        ? ko ? '현재 이용 중인 플랜' : 'Current Plan'
        : trialActive && selected === 'pro'
          ? ko ? 'Pro 구독 시작하기' : 'Subscribe to Pro'
          : ko ? (selected === 'plus' ? 'Plus로 시작하기' : 'Pro로 시작하기') : 'Start Learning';

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} bounces={false}>
        {/* Coral-pink top hero banner with flamingo mascot */}
        <LinearGradient
          colors={['#FF7484', '#FF99A0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: Math.max(ins.top, 14) + 8,
            paddingBottom: 26,
            paddingHorizontal: 20,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
            overflow: 'hidden',
          }}
        >
          {/* Decorative sparkles */}
          <Text style={{ position: 'absolute', right: 128, top: Math.max(ins.top, 14) + 20, fontSize: 16, color: 'rgba(255,255,255,0.65)' }}>✦</Text>
          <Text style={{ position: 'absolute', right: 20, top: Math.max(ins.top, 14) + 12, fontSize: 22, color: 'rgba(255,255,255,0.55)' }}>✦</Text>
          <Text style={{ position: 'absolute', right: 152, bottom: 26, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>✦</Text>

          {/* Right peeking flamingo mascot */}
          <View pointerEvents="none" style={{ position: 'absolute', right: -4, bottom: -16 }}>
            <Img k="study_tr" width={144} />
          </View>

          <Pressable
            onPress={nav.back}
            accessibilityLabel={ko ? '닫기' : 'Close'}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: 'rgba(255,255,255,0.32)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <Ionicons name="close" size={20} color="#fff" />
          </Pressable>

          <Text style={{ fontSize: 28, fontWeight: '900', color: '#fff', letterSpacing: -0.3 }}>
            Momoring Plans
          </Text>
          <Text style={{ fontSize: 14.5, fontWeight: '600', color: 'rgba(255,255,255,0.95)', marginTop: 4, maxWidth: '64%' }}>
            {ko ? '나에게 딱 맞는 플랜을 골라 보세요' : 'Choose the best plan for your journey'}
          </Text>
          {trialActive ? (
            <View style={{ alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.28)', borderRadius: 999, paddingHorizontal: 11, paddingVertical: 5, marginTop: 10 }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#fff' }}>
                {ko ? `🎁 Pro 무료 체험 D-${trialDaysLeft} · 자동 결제 없음` : `🎁 Pro Free Trial D-${trialDaysLeft} · No card charged`}
              </Text>
            </View>
          ) : null}
        </LinearGradient>

        <View style={{ paddingHorizontal: 18, paddingTop: 14 }}>
          {/* Contextual upgrade banner when triggered from a locked item */}
          {reason ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFE8EB', borderWidth: 1, borderColor: '#FFC4CB', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 11, marginBottom: 12 }}>
              <Ionicons name="lock-open" size={18} color={CORAL_DARK} style={{ marginRight: 9 }} />
              <Text style={{ flex: 1, fontSize: 13.5, fontWeight: '700', color: CORAL_DARK, lineHeight: 19 }}>
                {paywallMessage(reason, sub, nl, isAdmin)}
              </Text>
            </View>
          ) : null}

          {/* Billing cycle toggle + region badge */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, gap: 8, flexWrap: 'wrap' }}>
            <View style={{ flexDirection: 'row', backgroundColor: '#FFE8EA', borderRadius: 999, padding: 3 }}>
              {(['monthly', 'yearly'] as const).map((c) => {
                const on = cycle === c;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setCycle(c)}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 7,
                      borderRadius: 999,
                      backgroundColor: on ? '#fff' : 'transparent',
                    }}
                  >
                    <Text style={{ fontSize: 12.5, fontWeight: '800', color: on ? CORAL_DARK : SUB }}>
                      {c === 'monthly'
                        ? (ko ? '월간 결제' : 'Monthly')
                        : (ko ? `연간 · ${pricing.pro.yearlySavingsPct}% 할인` : `Yearly · Save ${pricing.pro.yearlySavingsPct}%`)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: '#F3DFE0', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 }}>
              <Text style={{ fontSize: 11.5, fontWeight: '700', color: SUB }}>{pricing.badge[nl]}</Text>
            </View>
          </View>

          {/* Admin-only quick PPP tier preview switcher */}
          {isAdmin ? (
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}>
              {(['kr', 'tier1', 'tier2'] as const).map((tv) => (
                <Pressable
                  key={tv}
                  onPress={() => setTierView(tv)}
                  style={{
                    flex: 1,
                    paddingVertical: 6,
                    borderRadius: 10,
                    alignItems: 'center',
                    backgroundColor: tierView === tv ? TEXT : '#FBEBEC',
                  }}
                >
                  <Text style={{ fontSize: 11.5, fontWeight: '700', color: tierView === tv ? '#fff' : SUB }}>
                    {tv === 'kr' ? 'KR (₩)' : tv === 'tier1' ? 'Global ($)' : 'Emerging ($)'}
                  </Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          {/* 1. Free Card */}
          <Pressable onPress={() => setSelected('free')} style={cardStyle('free')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ backgroundColor: '#F3E9E8', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
                <Text style={{ fontSize: 10.5, fontWeight: '800', color: '#8A7876', letterSpacing: 0.6 }}>BASIC</Text>
              </View>
              {!trialActive && currentPlan === 'free' ? (
                <Text style={{ fontSize: 11.5, fontWeight: '700', color: SUB }}>{ko ? '현재 플랜' : 'Current'}</Text>
              ) : null}
            </View>
            <Text style={{ fontSize: 21, fontWeight: '800', color: TEXT, marginTop: 8 }}>Free</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 2, marginBottom: 6 }}>
              <Text style={{ fontSize: 28, fontWeight: '900', color: TEXT }}>{pricing.freeLabel}</Text>
              <Text style={{ fontSize: 13.5, color: SUB, marginLeft: 8, fontWeight: '500' }}>{ko ? '평생 무료' : 'Always free'}</Text>
            </View>
            <CheckRow muted text={ko ? '가입 후 7일 Pro 전체 무료 체험 (카드 불필요)' : '7-day Pro free trial on signup (no card needed)'} />
            <CheckRow muted text={ko ? '언어 1개 · 6노드 중 앞 2노드(개념 A + 드릴 A) 무료 개방' : '1 language · First 2 of 6 nodes (Learn A + Drill A) free'} />
            <CheckRow muted text={ko ? '드라마 초반 2편 무료 + 캐싱된 원어민 MP3 재생' : 'First 2 drama episodes free + cached native MP3 audio'} />
            <CheckRow muted text={ko ? 'Half 실전 모의고사 1회 체험' : '1 Half Mock Test trial'} />
          </Pressable>

          {/* 2. Pro Card */}
          <Pressable onPress={() => setSelected('pro')} style={cardStyle('pro')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 21, fontWeight: '800', color: TEXT }}>Pro</Text>
                {trialActive ? (
                  <View style={{ backgroundColor: '#FFE8EB', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}>
                    <Text style={{ fontSize: 10.5, fontWeight: '800', color: CORAL_DARK }}>{ko ? '체험 중' : 'In Trial'}</Text>
                  </View>
                ) : !isAdmin && currentPlan === 'pro' ? (
                  <View style={{ backgroundColor: '#F3E9E8', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}>
                    <Text style={{ fontSize: 10.5, fontWeight: '700', color: SUB }}>{ko ? '현재 플랜' : 'Current'}</Text>
                  </View>
                ) : null}
              </View>
              <LinearGradient
                colors={['#FF7484', '#FF9299']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ borderRadius: 999, paddingHorizontal: 11, paddingVertical: 4 }}
              >
                <Text style={{ fontSize: 10.5, fontWeight: '800', color: '#fff', letterSpacing: 0.5 }}>POPULAR</Text>
              </LinearGradient>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 30, fontWeight: '900', color: CORAL }}>{proPrice}</Text>
              <Text style={{ fontSize: 14.5, fontWeight: '700', color: CORAL, marginLeft: 4 }}>
                {cycle === 'yearly' ? (ko ? '/ 년' : '/ yr') : (ko ? '/ 월' : '/ mo')}
              </Text>
              <Text style={{ fontSize: 12.5, color: SUB, marginLeft: 8 }}>
                {cycle === 'yearly' ? (ko ? '연간 일괄 결제' : 'Billed yearly') : (ko ? '매월 자동 결제' : 'Billed monthly')}
              </Text>
            </View>
            {proNote ? <Text style={{ fontSize: 11.5, color: SUB, marginTop: 2 }}>{proNote}</Text> : null}
            <View style={{ marginTop: 6 }}>
              <CheckRow text={ko ? '1개 언어 집중 (월 1회 변경 가능)' : '1 language (change 1x/month)'} />
              <CheckRow text={proTrackLine} />
              <CheckRow text={ko ? '드라마 상황별 5화 오픈 (총 50편 · 50%)' : '5 drama episodes per situation (50%)'} />
              <CheckRow text={ko ? '주간 부모님 학습 리포트 전체 분석 + 공유/인쇄' : 'Full Weekly Parent Report + print/share'} />
            </View>
          </Pressable>

          {/* 3. Plus Card */}
          <Pressable onPress={() => setSelected('plus')} style={cardStyle('plus')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 21, fontWeight: '800', color: TEXT }}>Plus</Text>
              <LinearGradient
                colors={['#F56A87', '#FF8BA0']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ borderRadius: 999, paddingHorizontal: 11, paddingVertical: 4 }}
              >
                <Text style={{ fontSize: 10.5, fontWeight: '800', color: '#fff', letterSpacing: 0.5 }}>ALL ACCESS</Text>
              </LinearGradient>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 30, fontWeight: '900', color: CORAL }}>{plusPrice}</Text>
              <Text style={{ fontSize: 14.5, fontWeight: '700', color: CORAL, marginLeft: 4 }}>
                {cycle === 'yearly' ? (ko ? '/ 년' : '/ yr') : (ko ? '/ 월' : '/ mo')}
              </Text>
              <Text style={{ fontSize: 12.5, color: SUB, marginLeft: 8 }}>
                {cycle === 'yearly' ? (ko ? '연간 일괄 결제' : 'Billed yearly') : (ko ? '매월 자동 결제' : 'Billed monthly')}
              </Text>
            </View>
            {plusNote ? <Text style={{ fontSize: 11.5, color: SUB, marginTop: 2 }}>{plusNote}</Text> : null}
            <View style={{ marginTop: 8, backgroundColor: '#FFF1F3', borderRadius: 12, paddingHorizontal: 11, paddingVertical: 7, borderWidth: 1, borderColor: '#FFD6DC' }}>
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: CORAL_DARK }}>
                {ko ? '✨ Pro의 모든 혜택 + 추가 프리미엄 혜택' : '✨ Everything in Pro, plus:'}
              </Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <CheckRow text={ko ? '일상회화 + 시험반 2개 트랙 100% 전체 오픈' : 'Both tracks unlocked: General + Exam (100%)'} />
              <CheckRow text={ko ? '드라마 전체 시나리오 100% 무제한 오픈' : 'All drama scenarios (100% Unlimited)'} />
              <CheckRow text={ko ? '5대 시험 Full & Half 실전 모의고사 무제한' : 'Unlimited Full & Half real Mock Tests (all 5 exams)'} />
              <CheckRow text={ko ? '공식 CEFR 수료증(Pre-A1~C2) PDF·이메일 발급' : 'Official CEFR certificates (PDF & Email)'} />
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* Fixed bottom CTA footer */}
      <View style={{ paddingHorizontal: 18, paddingTop: 10, paddingBottom: Math.max(ins.bottom, 14), backgroundColor: BG, borderTopWidth: 1, borderTopColor: '#F5E3E4' }}>
        <Pressable disabled={busy} onPress={onContinue} style={{ borderRadius: 16, overflow: 'hidden', opacity: busy ? 0.7 : 1 }}>
          <LinearGradient
            colors={['#FF7484', '#FF8F9A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}
          >
            {busy ? <ActivityIndicator color="#fff" style={{ marginRight: 8 }} /> : null}
            <Text style={{ color: '#fff', fontSize: 16.5, fontWeight: '800', letterSpacing: 0.2 }}>{ctaText}</Text>
          </LinearGradient>
        </Pressable>
        <Text style={{ textAlign: 'center', fontSize: 11.5, color: '#9A8785', marginTop: 8 }}>
          {ko
            ? '언제든 해지 가능 · 정기 구독 · 이용약관 및 개인정보 처리방침'
            : 'Cancel anytime · Recurring subscription · Terms & Privacy'}
        </Text>
        {sub.subscriptionStatus === 'active' && sub.stripeCustomerId ? (
          <Pressable
            onPress={async () => {
              const idToken = await getIdToken();
              await startStripeCheckout({
                mode: 'portal',
                plan: currentPlan === 'plus' ? 'plus' : 'pro',
                pricingTier: tier,
                billingCycle: cycle,
                userId: session?.user.id,
                email: session?.user.email,
                accessToken: idToken ?? session?.access_token,
                stripeCustomerId: sub.stripeCustomerId,
              });
            }}
            style={{ alignItems: 'center', paddingTop: 8 }}
          >
            <Text style={{ fontSize: 12.5, fontWeight: '700', color: CORAL_DARK, textDecorationLine: 'underline' }}>
              {ko ? '구독 관리 / 결제 수단 변경' : 'Manage subscription / billing'}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
