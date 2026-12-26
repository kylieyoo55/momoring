# Momoring (모모링) Pricing & Reverse Trial Specification

> Updated: 2026-12-26 · Single source of truth for subscription tiers, 7-day no-card Reverse Trial, PPP regional pricing, Firestore schema, and conversion UX.

---

## 1. Overview & Growth Philosophy

- **App:** Momoring (모모링) — 5개 언어 학습(중국어·일본어·인도네시아어·튀르키예어·영어) 및 드라마 시나리오 앱
- **Theme:** Soft Pastel Light Pink & Coral-Pink (`#FFF5F5` 배경, 둥근 화이트 카드, `#FF6B7B` 코랄 핑크 포인트, 3D 클레이 아기 플라밍고 마스코트)
- **Monetization Model:** **7-Day No-Card Reverse Trial** + **3-Tier (`free`, `pro`, `plus`)** — 1인 1언어 집중 구조

### 4단계 구독 전환 퍼널 (UX Principles)
1. **첫 3분 아하 모먼트 (Aha Moment):** 가입 직후 벽을 치지 않고 기초 문자·발음 및 첫 챕터를 100% 완주하게 해 즉각적인 성취감을 제공.
2. **카드 없는 7일 리버스 트라이얼 (Reverse Trial):** 신규 및 기존 Free 유저에게 **7일간 `Pro` 혜택을 무료 제공** (카드 등록 불필요, 종료 시 자동 결제 없이 `Free`로 안전하게 전환).
3. **내 데이터 미리보기 & 드라마 다음 화 예고:**
   - **주간 부모님 리포트:** Free 상태에서도 실제 KPI(학습 일수·시간·주간 XP)와 요일별 막대그래프를 보여주고, 핵심 분석(영역별 성취도 · 배운 표현 TOP 3 · 복습 필요 표현)만 **블러 처리 + `내 분석 확인하기 (Pro)` CTA**로 노출.
   - **드라마:** 모든 상황(장르)의 **1화(`FREE` 배지)**를 무료로 열어두고, 완료 화면에 **다음 화 제목 + 첫 대사 예고 카드**를 표시한 뒤 자연스럽게 업그레이드 유도.
4. **성취 직후 Paywall 타이밍:** 앱 실행 직후나 레슨 도중이 아닌, **챕터 100% 완주 축하 화면 · 3일 이상 연속 스트릭 달성 직후 · 드라마 1화 클리어 직후**에 부드러운 업그레이드 카드 노출.

---

## 2. Subscription Tiers & Feature Matrix

| Feature | `free` (체험 종료 후) | `7-Day Reverse Trial` (가입 직후) | `pro` (POPULAR · 1트랙 집중) | `plus` (ALL ACCESS · 올인원) |
| :--- | :--- | :--- | :--- | :--- |
| **가격** | `$0` / `₩0` | `$0` (카드 등록 없음 · 자동 결제 없음) | 지역별 PPP (아래 표 참고) | 지역별 PPP (아래 표 참고) |
| **Active Language** | 1개 언어 선택 (고정) | 1개 언어 집중 | 1개 언어 집중 | 1개 언어 집중 |
| **Language Change** | 불가 | 월 1회 가능 | **월 1회** 변경 가능 | **월 1회** 변경 가능 |
| **Chapter Nodes** | **첫 챕터(`chapterIndex === 0`) 100% 완주 무료** | 선택한 **1개 트랙** 전체 오픈 | 선택한 **1개 트랙** 전체 오픈 | **2개 트랙 100% 전체** 오픈 |
| **Curriculum Tracks** | 선택한 1개 트랙 첫 챕터 체험 | **General OR Exam 중 택 1** | **General OR Exam 중 택 1** *(해당 언어 시험 2종 모두 포함)* | **General + Exam 모두 100%** |
| **Drama Scenarios** | **모든 장르(상황)별 1화 무료 (`FREE` 배지)** | **상황별 5화 오픈 (약 50%)** | **상황별 5화 오픈 (총 50편 · 50%)** | **전체 100개 시나리오 100% 무제한** |
| **Mock Exams** | 레벨별 **모의고사 1회** 체험 | 시험반 전체 (또는 1회) | 시험반 선택 시 전체 (회화반은 1회) | **전 레벨 50회 무제한** |
| **Weekly Parent Report** | KPI·요일 그래프 + **상세 분석 블러 미리보기** | **전체 분석 + 공유/인쇄** | **전체 분석 + 공유/인쇄** | **전체 분석 + 공유/인쇄** |
| **CEFR Certificates** | Pre-A1 체험 | 안내 제공 | 안내 제공 | **Pre-A1 ~ C2 공식 수료증 PDF·이메일 발급** |

---

## 3. Regional Pricing Tiers (PPP-based)

실제 디바이스 시간대/지역을 기준으로 `pricingTier`를 자동 판별합니다(해외 거주 한국어 UI 유저도 USD 표시).

| Region Group | Target Countries | `pro` (Monthly / Yearly) | `plus` (Monthly / Yearly) |
| :--- | :--- | :--- | :--- |
| **`tier1` (Global)** | US, CA, AU, NZ, EU, JP 등 | **$7.99** / **$59.99 yr** (37% 할인) | **$11.99** / **$89.99 yr** (37% 할인) |
| **`kr` (Korea)** | 대한민국 (KRW) | **₩8,900** / **₩69,000 yr** (35% 할인) | **₩12,900** / **₩99,000 yr** (36% 할인) |
| **`tier2` (Emerging)** | ID, VN, PH, TH, TR, 아프리카, 동유럽 | **$2.99** / **$24.99 yr** *(ID 참고: 49,000 IDR)* | **$4.99** / **$39.99 yr** *(ID 참고: 79,000 IDR)* |

> **기본 결제 주기:** `PricingScreen` 진입 시 **연간 결제(`yearly`)**가 기본 선택되며, 언제든 월간(`monthly`)으로 전환 가능합니다.

---

## 4. Firestore Data Model

Momoring은 **Firebase Auth + Cloud Firestore + Firebase Cloud Functions(Stripe)**로 운영됩니다(Supabase 미사용).

### `momoring_profiles/{uid}` & `momoring_progress/{uid}.state.sub`
```ts
type SubscriptionState = {
  planType: 'free' | 'pro' | 'plus';
  pricingTier: 'tier1' | 'kr' | 'tier2';
  pricingTierManual?: boolean;
  billingCycle: 'monthly' | 'yearly';
  activeLanguage: 'zh' | 'ja' | 'id' | 'tr' | 'en' | null;
  activeTrack: 'general' | 'exam' | null;
  lastLanguageChangedAt: string | null;   // ISO timestamp (월 1회 변경 제한)
  trialStartedAt?: string | null;         // ISO timestamp (7일 리버스 트라이얼 시작)
  trialEndsAt?: string | null;            // ISO timestamp (trialStartedAt + 7일)
  stripeCustomerId: string | null;
  subscriptionStatus: string;             // 'active' | 'canceled' | 'past_due' | 'inactive'
  simPlan?: 'free' | 'pro' | 'plus' | null; // 관리자 전용 프리뷰 스위치
};
```

---

## 5. Access Control Rules (`src/lib/accessControl.ts`)

| Helper | 동작 규칙 |
| :--- | :--- |
| `isTrialActive(sub, isAdmin)` | `planType === 'free'`이고 `trialEndsAt > now`일 때 `true` (관리자 `simPlan` 프리뷰 시 `false`) |
| `trialDaysLeft(sub, isAdmin)` | 남은 체험 일수 (`1..7`, 비활성 시 `0`) |
| `effectivePlan(sub, isAdmin)` | 관리자 `simPlan` → 유료 `planType` → 활성 트라이얼이면 **`'pro'`** → 그 외 `'free'` |
| `canChangeLanguage(sub, isAdmin)` | `free`: 초기 선택 후 고정 / `trial`/`pro`/`plus`: 30일마다 1회 변경 |
| `canAccessTrack(sub, track, isAdmin)` | `plus`: 두 트랙 모두 / 그 외: `activeTrack` 단일 트랙 (시험 2종 모두 포함) |
| `canAccessNode(sub, nodeIndex, track, isAdmin, chapterIndex)` | `plus`: 전체 / `trial`/`pro`: 선택 트랙 전체 / `free`: **첫 챕터(`chapterIndex === 0`) 100% 오픈** |
| `canAccessDramaScenario(sub, scenarioIndex, scenarioIndexInSituation, isAdmin)` | `plus`: 전체 / `trial`/`pro`: 상황별 첫 5화 (`< 5`) / `free`: **모든 장르 1화 (`=== 0`) 무료** |
| `canAccessParentReport(sub, isAdmin)` | `trial`/`pro`/`plus`: 전체 분석 + 공유/인쇄 / `free`: KPI·차트 + 상세 분석 블러 미리보기 |
| `canAccessMockTest(sub, setNum, isAdmin)` | `plus`: 전 레벨 50회 / `trial`/`pro`: 시험반 전체 (또는 #1) / `free`: #1 체험 |

---

## 6. Conversion UX Touchpoints

- **홈 화면 (`src/screens/Main.tsx`):** 리버스 트라이얼 중 `🎁 Pro 무료 체험 D-N · 카드 등록 없이 전체 체험 중` 배지 노출 (`D-2` 이하일 때 종료 임박 강조), 프로필 멤버십 카드에 체험 잔여일 표시.
- **정규 레슨 완료 (`src/screens/Daily.tsx`):** 챕터 100% 완주 또는 3일+ 연속 스트릭 달성 직후에만 축하형 업그레이드 제안 카드 노출.
- **드라마 (`src/screens/Drama.tsx`):** 장르별 1화에 민트색 `FREE` 배지 표시, 완료 직후 잠긴 다음 화의 **제목 + 첫 대사 예고 카드** 노출.
- **주간 부모님 리포트 (`src/screens/ParentReport.tsx`):** 학습 일수·시간·주간 XP·요일 막대그래프는 무료 공개, 영역별 성취도·배운 표현 TOP 3·복습 단어는 블러 처리 후 `내 분석 확인하기 (Pro)` CTA 제공.
- **요금제 화면 (`src/screens/Pricing.tsx`):** 코랄 핑크 히어로 배너 + 플라밍고 마스코트 + 체험 잔여일 배지 + 연간 결제 기본 ON + `Free` → `Pro [POPULAR]` → `Plus [ALL ACCESS]` 카드 스택.
