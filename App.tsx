import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/lib/auth';
import { Nav, NavCtx, Route } from './src/nav';
import { LoginScreen } from './src/screens/Login';
import { CompleteScreen, LessonScreen } from './src/screens/Lesson';
import { HomeScreen, PathScreen, ProfileScreen, ReviewScreen, TryoutScreen } from './src/screens/Main';
import { GoalScreen, LanguageScreen, LevelScreen, LevelTestScreen, NativeScreen } from './src/screens/Onboarding';
import { StoreProvider, useStore } from './src/store';
import { C } from './src/theme';
import { ToastHost } from './src/ui';

function Router() {
  const { s, ready } = useStore();
  const auth = useAuth();
  const [stack, setStack] = useState<Route[]>([]);

  useEffect(() => {
    if (ready && !stack.length) setStack([s.onboarded ? { name: 'tabs', tab: 'learn' } : { name: 'native' }]);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const nav: Nav = useMemo(() => ({
    route: stack[stack.length - 1],
    push: (r) => setStack((st) => [...st, r]),
    back: () => setStack((st) => {
      if (st.length > 1) return st.slice(0, -1);
      const top = st[0];
      return top && top.name !== 'tabs' && top.name !== 'native' ? [{ name: 'tabs', tab: 'learn' }] : st;
    }),
    reset: (r) => setStack(r.name === 'path' ? [{ name: 'tabs', tab: 'learn' }, r] : [r]),
  }), [stack]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) { nav.back(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack, nav]);

  const r = nav.route;
  if (auth.ready && auth.enabled && !auth.session) return <View style={{ flex: 1 }}><LoginScreen /><ToastHost /></View>;
  if (!ready || !auth.ready || !r) return <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.coral} /></View>;

  let screen: React.ReactNode = null;
  switch (r.name) {
    case 'native': screen = <NativeScreen />; break;
    case 'language': screen = <LanguageScreen />; break;
    case 'goal': screen = <GoalScreen />; break;
    case 'level': screen = <LevelScreen />; break;
    case 'levelTest': screen = <LevelTestScreen />; break;
    case 'path': screen = <PathScreen />; break;
    case 'lesson': screen = <LessonScreen key={`${r.step}-${r.mode}`} step={r.step} mode={r.mode} />; break;
    case 'complete': screen = <CompleteScreen xp={r.xp} acc={r.acc} step={r.step} mode={r.mode} />; break;
    case 'tabs':
      screen = r.tab === 'review' ? <ReviewScreen /> : r.tab === 'tryout' ? <TryoutScreen /> : r.tab === 'profile' ? <ProfileScreen /> : <HomeScreen />;
      break;
  }
  return <NavCtx.Provider value={nav}><View style={{ flex: 1 }}>{screen}<ToastHost /></View></NavCtx.Provider>;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StoreProvider>
          <StatusBar style="dark" />
          <Router />
        </StoreProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
