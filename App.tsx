import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/lib/auth';
import { Nav, NavCtx, Route } from './src/nav';
import { LoginScreen } from './src/screens/Login';
import { DailyCourseScreen, DailyDayScreen, DailyReviewScreen, DailySkipScreen, DailyTestScreen } from './src/screens/Daily';
import { CompleteScreen, LessonScreen } from './src/screens/Lesson';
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
    if (ready && !stack.length) setStack([s.onboarded ? { name: 'tabs', tab: 'learn' } : { name: 'native' }]);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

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
    reset: (r) => setStack(r.name === 'path' || r.name === 'daily' ? [{ name: 'tabs', tab: 'learn' }, r] : [r]),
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
    case 'path': screen = <PathScreen />; break;
    case 'daily': screen = <DailyCourseScreen />; break;
    case 'day': screen = <DailyDayScreen key={r.id} id={r.id} />; break;
    case 'dailySkip': screen = <DailySkipScreen key={r.week} week={r.week} />; break;
    case 'dailyTest': screen = <DailyTestScreen key={r.id} id={r.id} />; break;
    case 'dailyReview': screen = <DailyReviewScreen />; break;
    case 'dramaGroup': screen = <DramaGroupScreen key={r.group} group={r.group} />; break;
    case 'drama': screen = <DramaSceneScreen key={r.id} id={r.id} />; break;
    case 'lesson': screen = <LessonScreen key={`${r.step}-${r.mode}-${r.target}`} step={r.step} mode={r.mode} target={r.target} />; break;
    case 'complete': screen = <CompleteScreen xp={r.xp} acc={r.acc} step={r.step} mode={r.mode} />; break;
    case 'tabs':
      if (needsLevel) { screen = <LanguageScreen />; break; }
      screen = r.tab === 'review' ? <ReviewScreen /> : r.tab === 'drama' ? <DramaScreen /> : r.tab === 'tryout' ? <TryoutScreen /> : r.tab === 'profile' ? <ProfileScreen /> : <HomeScreen />;
      break;
  }
  return <NavCtx.Provider value={nav}><View style={{ flex: 1 }}>{screen}<ToastHost /></View></NavCtx.Provider>;
}

/** On a wide web browser (a PC), show the app inside a phone-sized frame instead of stretching it. */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  if (Platform.OS !== 'web' || width < 600) return <>{children}</>;
  return (
    <View style={{ flex: 1, backgroundColor: '#E9E4E2', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 390, height: Math.min(844, height - 32), borderRadius: 40, overflow: 'hidden', borderWidth: 10, borderColor: '#1F1B1A', backgroundColor: C.bg,
        shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 30, shadowOffset: { width: 0, height: 12 } }}>
        {children}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PhoneFrame>
        <AuthProvider>
          <StoreProvider>
            <StatusBar style="dark" />
            <Router />
          </StoreProvider>
        </AuthProvider>
      </PhoneFrame>
    </SafeAreaProvider>
  );
}
