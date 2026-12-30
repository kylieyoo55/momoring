import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, Pressable, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DeviceFrame } from './src/components/DeviceFrame';
import { AuthProvider, useAuth } from './src/lib/auth';
import { Nav, NavCtx, Route } from './src/nav';
import { LoginScreen } from './src/screens/Login';
import { DailyCourseScreen, DailyReviewScreen, DailySkipScreen, DailyTestScreen } from './src/screens/Daily';
import { CompleteScreen, LessonScreen } from './src/screens/Lesson';
import { NodeSessionScreen } from './src/screens/NodeSession';
import { MockExamScreen } from './src/screens/MockExam';
import { KanaLessonScreen, KanaReviewScreen, KanaScreen } from './src/screens/Kana';
import { IdAlphaLessonScreen } from './src/screens/IdAlpha';
import { EnAlphaLessonScreen } from './src/screens/EnAlpha';
import { TrAlphaLessonScreen } from './src/screens/TrAlpha';
import { CertificatesScreen } from './src/screens/Certificates';
import { PricingScreen } from './src/screens/Pricing';
import { ParentReportScreen } from './src/screens/ParentReport';
import { DramaGroupScreen, DramaSceneScreen, DramaScreen } from './src/screens/Drama';
import { HomeScreen, ProfileScreen, ReviewScreen, TryoutScreen } from './src/screens/Main';
import { DailyGoalScreen, ExamScreen, GoalScreen, HintPrefScreen, LanguageScreen, LevelScreen, LevelTestScreen, NativeScreen } from './src/screens/Onboarding';
import { StoreProvider, isPlaced, useStore } from './src/store';
import { C } from './src/theme';
import { stopAllSpeech, ToastHost } from './src/ui';

function Router() {
  const { s, ready } = useStore();
  const auth = useAuth();
  const [stack, setStack] = useState<Route[]>([]);

  const baseRoute: Route = useMemo(
    () => (s.onboarded ? { name: 'tabs', tab: 'learn' } : { name: 'native' }),
    [s.onboarded],
  );

  // Phase 0: Login wall removed! Derive the active navigation stack without synchronous setState in effects.
  const effectiveStack: Route[] = useMemo(() => {
    if (!ready) return [];
    if (!stack.length) return [baseRoute];
    if (s.onboarded && stack.length === 1 && stack[0].name === 'native') {
      return [{ name: 'tabs', tab: 'learn' }];
    }
    if (auth.session && stack[stack.length - 1].name === 'login') {
      return stack.length > 1 ? stack.slice(0, -1) : [{ name: 'tabs', tab: 'learn' }];
    }
    return stack;
  }, [ready, stack, baseRoute, s.onboarded, auth.session]);

  const needsLevel = ready && s.onboarded && !isPlaced(s);

  const nav: Nav = useMemo(() => ({
    route: effectiveStack[effectiveStack.length - 1],
    push: (r) => setStack((st) => [...(st.length ? st : [baseRoute]), r]),
    back: () => setStack((st) => {
      const cur = st.length ? st : [baseRoute];
      if (cur.length > 1) return cur.slice(0, -1);
      const top = cur[0];
      return top && top.name !== 'tabs' && top.name !== 'native' ? [{ name: 'tabs', tab: 'learn' }] : cur;
    }),
    reset: (r) => setStack(r.name === 'path' || r.name === 'daily' || r.name === 'kana' ? [{ name: 'tabs', tab: 'learn' }, r] : [r]),
  }), [effectiveStack, baseRoute]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (effectiveStack.length > 1) { nav.back(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [effectiveStack, nav]);

  const r = nav.route;
  useLayoutEffect(() => { stopAllSpeech(); }, [r]);
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.dataset.lang = s.tl ?? 'zh';
    }
  }, [s.tl]);
  if (!ready || !auth.ready || !r) return <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.coral} /></View>;

  let screen: React.ReactNode = null;
  switch (r.name) {
    case 'native': screen = <NativeScreen />; break;
    case 'language': screen = <LanguageScreen />; break;
    case 'goal': screen = <GoalScreen />; break;
    case 'exam': screen = <ExamScreen />; break;
    case 'dailyGoal': screen = <DailyGoalScreen />; break;
    case 'hintPref': screen = <HintPrefScreen />; break;
    case 'level': screen = <LevelScreen />; break;
    case 'levelTest': screen = <LevelTestScreen />; break;
    case 'login': screen = <LoginScreen promptReason={r.promptReason} onClose={nav.back} />; break;
    case 'kana': screen = <KanaScreen />; break;
    case 'kanaLesson': screen = <KanaLessonScreen key={r.id} id={r.id} />; break;
    case 'kanaReview': screen = <KanaReviewScreen />; break;
    case 'idAlphaLesson': screen = <IdAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'trAlphaLesson': screen = <TrAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'enAlpha': screen = <EnAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'certificates': screen = <CertificatesScreen admin={r.admin} claim={r.claim} />; break;
    case 'pricing': screen = <PricingScreen reason={r.reason} recommended={r.recommended} />; break;
    case 'parentReport': screen = <ParentReportScreen />; break;
    case 'path': screen = <DailyCourseScreen />; break;
    case 'daily': screen = <DailyCourseScreen />; break;
    case 'day': screen = <NodeSessionScreen week={1} nodeIndex={0} />; break;
    case 'nodeSession': screen = <NodeSessionScreen key={`${r.week}-${r.nodeIndex}-${r.nonce ?? 0}`} week={r.week} nodeIndex={r.nodeIndex} isFirstOnboardingLesson={r.isFirstOnboardingLesson} />; break;
    case 'mockExam': screen = <MockExamScreen key={`${r.levelIndex}-${r.setNum}-${r.mode}`} levelIndex={r.levelIndex} setNum={r.setNum} mode={r.mode} />; break;
    case 'dailySkip': screen = <DailySkipScreen key={r.week} week={r.week} />; break;
    case 'dailyTest': screen = <DailyTestScreen key={r.id} id={r.id} />; break;
    case 'dailyReview': screen = <DailyReviewScreen />; break;
    case 'dramaGroup': screen = <DramaGroupScreen key={r.group} group={r.group} />; break;
    case 'drama': screen = <DramaSceneScreen key={r.id} id={r.id} />; break;
    case 'lesson': screen = <LessonScreen key={`${r.step}-${r.mode}-${r.target}-${r.mockLevel}-${r.mockSet}`} step={r.step} mode={r.mode} target={r.target} mockLevel={r.mockLevel} mockSet={r.mockSet} />; break;
    case 'complete': screen = <CompleteScreen xp={r.xp} acc={r.acc} step={r.step} mode={r.mode} />; break;
    case 'tabs':
      if (needsLevel) { screen = !auth.isAdmin && s.tl ? <GoalScreen /> : <LanguageScreen />; break; }
      screen = r.tab === 'review' ? <ReviewScreen /> : r.tab === 'drama' ? <DramaScreen /> : r.tab === 'tryout' ? <TryoutScreen /> : r.tab === 'profile' ? <ProfileScreen /> : <HomeScreen />;
      break;
  }
  return <NavCtx.Provider value={nav}><View style={{ flex: 1 }}>{screen}<ToastHost /></View></NavCtx.Provider>;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message ?? '' };
  }
  componentDidCatch(error: Error) {
    console.warn('[AppErrorBoundary]', error?.message);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', padding: 28 }}>
          <Text style={{ fontSize: 38, marginBottom: 10 }}>🍑</Text>
          <Text style={{ fontSize: 20, fontWeight: '900', color: C.text, textAlign: 'center' }}>
            잠깐 화면에 문제가 생겼어요
          </Text>
          <Text style={{ fontSize: 13.5, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 20 }}>
            아래 버튼을 눌러 홈으로 돌아가시면 안전하게 이어서 공부할 수 있어요.
          </Text>
          <Pressable
            onPress={() => {
              this.setState({ hasError: false, message: '' });
              if (Platform.OS === 'web' && typeof window !== 'undefined') window.location.href = '/';
            }}
            style={{
              marginTop: 20,
              backgroundColor: C.coral,
              borderRadius: 16,
              paddingHorizontal: 22,
              paddingVertical: 13,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '800' }}>홈으로 돌아가기</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <SafeAreaProvider>
      <DeviceFrame>
        <AppErrorBoundary>
          <AuthProvider>
            <StoreProvider>
              <StatusBar style="dark" />
              <Router />
            </StoreProvider>
          </AuthProvider>
        </AppErrorBoundary>
      </DeviceFrame>
    </SafeAreaProvider>
  );
}
