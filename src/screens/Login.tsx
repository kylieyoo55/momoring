import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { signInWithApple, signInWithEmail, signInWithGoogle, signUpWithEmail, useAuth } from '../lib/auth';
import { C } from '../theme';
import { CutePanda } from '../components/CutePanda';
import { CTA, Card, Img, Screen } from '../ui';

/** The official multicolour Google "G". */
function GoogleLogo({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  );
}

function SocialButton({ label, onPress, dark, disabled, icon }: { label: string; onPress: () => void; dark?: boolean; disabled?: boolean; icon: React.ReactNode }) {
  return (
    <Pressable disabled={disabled} onPress={onPress} style={({ pressed }) => ({
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, borderRadius: 14, marginBottom: 12,
      backgroundColor: dark ? '#000' : '#fff', borderWidth: dark ? 0 : 1, borderColor: '#DADCE0', opacity: disabled ? 0.55 : pressed ? 0.8 : 1,
    })}>
      {icon}
      <Text style={{ marginLeft: 10, fontSize: 16, fontWeight: '600', color: dark ? '#fff' : '#3C4043' }}>{label}</Text>
    </Pressable>
  );
}

export function LoginScreen({ promptReason, onClose }: { promptReason?: 'post_lesson' | 'post_placement' | 'profile'; onClose?: () => void } = {}) {
  const { authError, clearAuthError, completingAuth } = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const loading = busy || completingAuth;
  const [msg, setMsg] = useState<{ text: string; ok?: boolean } | null>(null);
  const [heroW, setHeroW] = useState(0);
  const { height } = useScreenSize();
  const ins = useSafeAreaInsets();
  const heroH = Math.round(Math.max(340, Math.min(height * 0.56, 620)));

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true); setMsg(null); clearAuthError();
    try { await fn(); } catch (e) { console.error('[Login]', e); setMsg({ text: (e as Error).message }); } finally { setBusy(false); }
  };
  const submit = () => run(async () => {
    if (!email.includes('@') || password.length < 6) throw new Error('Enter your email and a password of at least 6 characters.');
    if (mode === 'in') await signInWithEmail(email.trim(), password);
    else if (await signUpWithEmail(email.trim(), password)) setMsg({ text: 'Check your inbox to confirm your email, then sign in.', ok: true });
  });

  const input = { height: 50, borderRadius: 12, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', paddingHorizontal: 14, fontSize: 16, color: C.text, marginBottom: 10 } as const;

  return (
    <Screen top={false}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <View onLayout={(e) => setHeroW(e.nativeEvent.layout.width)} style={{ height: heroH + ins.top, overflow: 'hidden' }}>
          {/* soft theme pink, light enough to be easy on the eyes */}
          <LinearGradient colors={[C.coralSoft, '#FCE9E6', C.bg]} locations={[0, 0.6, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: heroH - 10 }}>
              {heroW > 0 ? <CutePanda k="wave_zh" w={heroW} h={heroH - 10} /> : null}
            </View>
            {onClose ? (
              <Pressable
                onPress={onClose}
                style={{
                  position: 'absolute',
                  left: 16,
                  top: Math.max(ins.top, 12) + 8,
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: 'rgba(255,255,255,0.88)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="chevron-back" size={22} color={C.coral} />
              </Pressable>
            ) : null}
          </View>
          <View style={{ marginTop: -34, borderTopLeftRadius: 32, borderTopRightRadius: 32, backgroundColor: C.bg, paddingHorizontal: 22, paddingTop: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <Img k="logo_mark" width={44} style={{ marginRight: 10 }} />
            <Text style={{ fontSize: 30, fontWeight: '800', color: C.text }}>Momoring</Text>
          </View>
          <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 4, marginBottom: 22 }}>
            {promptReason === 'post_lesson' || promptReason === 'post_placement'
              ? '방금 쌓은 학습 기록을 Firebase에 안전하게 저장하세요 · Save your progress'
              : 'Sign in to save your progress · 로그인하고 학습을 저장하세요'}
          </Text>

          <SocialButton disabled={loading} label="Continue with Google" icon={<GoogleLogo />} onPress={() => run(signInWithGoogle)} />
          <SocialButton disabled={loading} dark label="Continue with Apple" icon={<Ionicons name="logo-apple" size={22} color="#fff" />} onPress={() => run(signInWithApple)} />

          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 14 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
            <Text style={{ marginHorizontal: 10, color: C.muted, fontSize: 13 }}>or with email</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
          </View>

          <Card style={{ padding: 16 }}>
            <TextInput style={input} placeholder="Email" placeholderTextColor={C.muted} autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} />
            <TextInput style={input} placeholder="Password" placeholderTextColor={C.muted} secureTextEntry autoComplete={mode === 'in' ? 'current-password' : 'new-password'} value={password} onChangeText={setPassword} onSubmitEditing={submit} />
            <CTA label={mode === 'in' ? 'Sign in' : 'Create account'} arrow={false} disabled={loading} onPress={submit} style={{ marginTop: 4 }} />
            <Pressable onPress={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg(null); }} style={{ marginTop: 12, alignItems: 'center' }}>
              <Text style={{ color: C.coralText, fontSize: 14, fontWeight: '600' }}>{mode === 'in' ? 'New here? Create an account' : 'Already have an account? Sign in'}</Text>
            </Pressable>
          </Card>

          {loading ? <ActivityIndicator color={C.coral} style={{ marginTop: 14 }} /> : null}
          {msg ? <Text style={{ marginTop: 14, textAlign: 'center', color: msg.ok ? C.green : C.coralText, fontSize: 14 }}>{msg.text}</Text> : null}
          {!msg && authError ? <Text style={{ marginTop: 14, textAlign: 'center', color: C.coralText, fontSize: 14 }}>{authError}</Text> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
