import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DeviceFrame } from './src/components/DeviceFrame';
import { AuthProvider, useAuth } from './src/lib/auth';
import { Nav, NavCtx, Route } from './src/nav';
import { LoginScreen } from './src/screens/Login';
import { DailyCourseScreen, DailyDayScreen, DailyReviewScreen, DailySkipScreen, DailyTestScreen } from './src/screens/Daily';
import { CompleteScreen, LessonScreen } from './src/screens/Lesson';
import { KanaLessonScreen, KanaReviewScreen, KanaScreen } from './src/screens/Kana';
import { IdAlphaLessonScreen } from './src/screens/IdAlpha';
import { EnAlphaLessonScreen } from './src/screens/EnAlpha';
import { TrAlphaLessonScreen } from './src/screens/TrAlpha';
import { CertificatesScreen } from './src/screens/Certificates';
import { PricingScreen } from './src/screens/Pricing';
import { ParentReportScreen } from './src/screens/ParentReport';
import { DramaGroupScreen, DramaSceneScreen, DramaScreen } from './src/screens/Drama';
import { HomeScreen, PathScreen, ProfileScreen, ReviewScreen, TryoutScreen } from './src/screens/Main';
import { ExamScreen, GoalScreen, LanguageScreen, LevelScreen, LevelTestScreen, NativeScreen } from './src/screens/Onboarding';
import { StoreProvider, isPlaced, useStore } from './src/store';
import { C } from './src/theme';
import { stopAllSpeech, ToastHost } from './src/ui';

function Router() {
  const { s, ready } = useStore();
  const auth = useAuth();
  const [stack, setStack] = useState<Route[]>([]);

  useEffect(() => {
    if (auth.enabled && !auth.session) {
      if (stack.length) setStack([]);
      return;
    }
    if (!ready) return;
    if (!stack.length) {
      setStack([s.onboarded ? { name: 'tabs', tab: 'learn' } : { name: 'native' }]);
      return;
    }
    // Returning users may finish cloud Firestore sync after mounting `native`; jump straight to Home once onboarded.
    if (s.onboarded && stack.length === 1 && stack[0].name === 'native') {
      setStack([{ name: 'tabs', tab: 'learn' }]);
    }
  }, [ready, auth.enabled, auth.session, s.onboarded, stack]);

  // A signed-in account can arrive with a language that has no level yet. Until one is set, the home tabs show the
  // language step (→ goal → level), so such a course never opens without a level test.
  const needsLevel = ready && s.onboarded && !isPlaced(s);

  const nav: Nav = useMemo(() => ({
    route: stack[stack.length - 1],
    push: (r) => setStack((st) => [...st, r]),
    back: () => setStack((st) => {
      if (st.length > 1) return st.slice(0, -1);
      const top = st[0];
      return top && top.name !== 'tabs' && top.name !== 'native' ? [{ name: 'tabs', tab: 'learn' }] : st;
    }),
    reset: (r) => setStack(r.name === 'path' || r.name === 'daily' || r.name === 'kana' ? [{ name: 'tabs', tab: 'learn' }, r] : [r]),
  }), [stack]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) { nav.back(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack, nav]);

  const r = nav.route;
  // Changing screen silences the previous screen's audio. Layout effect runs before the new screen's effects, so its first word still plays.
  useLayoutEffect(() => { stopAllSpeech(); }, [r]);
  if (auth.ready && auth.enabled && !auth.session) return <View style={{ flex: 1 }}><LoginScreen /><ToastHost /></View>;
  if (!ready || !auth.ready || !r) return <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.coral} /></View>;

  let screen: React.ReactNode = null;
  switch (r.name) {
    case 'native': screen = <NativeScreen />; break;
    case 'language': screen = <LanguageScreen />; break;
    case 'goal': screen = <GoalScreen />; break;
    case 'exam': screen = <ExamScreen />; break;
    case 'level': screen = <LevelScreen />; break;
    case 'levelTest': screen = <LevelTestScreen />; break;
    case 'kana': screen = <KanaScreen />; break;
    case 'kanaLesson': screen = <KanaLessonScreen key={r.id} id={r.id} />; break;
    case 'kanaReview': screen = <KanaReviewScreen />; break;
    case 'idAlphaLesson': screen = <IdAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'trAlphaLesson': screen = <TrAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'enAlpha': screen = <EnAlphaLessonScreen key={r.id} id={r.id} />; break;
    case 'certificates': screen = <CertificatesScreen admin={r.admin} claim={r.claim} />; break;
    case 'pricing': screen = <PricingScreen reason={r.reason} recommended={r.recommended} />; break;
    case 'parentReport': screen = <ParentReportScreen />; break;
    case 'path': screen = <PathScreen />; break;
    case 'daily': screen = <DailyCourseScreen />; break;
    case 'day': screen = <DailyDayScreen key={r.id} id={r.id} />; break;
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

export default function App() {
  return (
    <SafeAreaProvider>
      <DeviceFrame>
        <AuthProvider>
          <StoreProvider>
            <StatusBar style="dark" />
            <Router />
          </StoreProvider>
        </AuthProvider>
      </DeviceFrame>
    </SafeAreaProvider>
  );
}
