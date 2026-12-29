// Firebase Auth provider for Momoring (Google on Web & Mobile APK, Apple, Email/Password) + Firestore admin lookup.
// Keeps the same `useAuth()` shape plus `authError` / `clearAuthError` so redirect/deep-link failures surface clearly.
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import {
  GoogleAuthProvider,
  OAuthProvider,
  User,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  getRedirectResult,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { firebaseAuth, firebaseEnabled, firestoreDb } from './firebase';

WebBrowser.maybeCompleteAuthSession();

const DEFAULT_MOBILE_AUTH_URL = 'https://momoring.vercel.app/api/mobile-auth';

export type AppSession = {
  user: {
    id: string;
    email?: string;
    user_metadata?: { full_name?: string; name?: string };
  };
  access_token?: string;
};

function needAuth() {
  if (!firebaseAuth) throw new Error('Firebase 설정이 누락되었습니다 (EXPO_PUBLIC_FIREBASE_*).');
  return firebaseAuth;
}

function mapUser(u: User, token?: string): AppSession {
  return {
    user: {
      id: u.uid,
      email: u.email ?? undefined,
      user_metadata: {
        full_name: u.displayName ?? undefined,
        name: u.displayName ?? undefined,
      },
    },
    access_token: token,
  };
}

/** Formats Firebase/OAuth errors into readable Korean/English guidance and always keeps the error code. */
export function formatAuthError(e: unknown, context = 'auth'): string {
  const err = e as { code?: string; message?: string };
  const code = err?.code || '';
  const raw = err?.message || String(e);
  console.error('[Auth]', context, code || '(no-code)', raw);

  const byCode: Record<string, string> = {
    'auth/unauthorized-domain':
      '승인되지 않은 도메인입니다. Firebase 콘솔의 Authorised domains 설정을 확인해 주세요.',
    'auth/popup-blocked':
      '팝업이 차단되었습니다. 브라우저 팝업 차단을 해제하거나 다시 시도해 주세요.',
    'auth/operation-not-allowed':
      '이 로그인 방식이 Firebase 콘솔에서 비활성화되어 있습니다.',
    'auth/network-request-failed':
      '네트워크 연결에 실패했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.',
    'auth/invalid-credential':
      '인증 정보가 올바르지 않거나 만료되었습니다. 다시 로그인해 주세요.',
    'auth/account-exists-with-different-credential':
      '같은 이메일로 이미 다른 로그인 방식이 등록되어 있습니다.',
    'auth/email-already-in-use':
      '이미 사용 중인 이메일입니다. 로그인으로 전환해 주세요.',
    'auth/weak-password':
      '비밀번호는 6자 이상이어야 합니다.',
    'auth/user-disabled':
      '비활성화된 계정입니다. 관리자에게 문의해 주세요.',
    'auth/too-many-requests':
      '시도 횟수가 많습니다. 잠시 후 다시 시도해 주세요.',
  };

  const base = byCode[code] || raw;
  return code && !base.includes(code) ? `${base} [${code}]` : base;
}

function parseCallbackParams(url: string): Record<string, string> {
  const out: Record<string, string> = {};
  const hashIdx = url.indexOf('#');
  const queryIdx = url.indexOf('?');
  const parts: string[] = [];
  if (queryIdx >= 0) {
    parts.push(url.slice(queryIdx + 1, hashIdx > queryIdx ? hashIdx : undefined));
  }
  if (hashIdx >= 0) parts.push(url.slice(hashIdx + 1));
  for (const part of parts) {
    const sp = new URLSearchParams(part);
    sp.forEach((v, k) => {
      if (!(k in out)) out[k] = v;
    });
  }
  return out;
}

let lastHandledToken = '';
let inFlightToken: { token: string; promise: Promise<boolean> } | null = null;

/** Completes native mobile Google Sign-In from a `momoring://auth?id_token=...` (or `#id_token=...`) callback URL. */
async function completeMobileGoogleUrl(url: string): Promise<boolean> {
  if (!url || (!url.startsWith('momoring://') && !url.startsWith('exp://'))) return false;
  const params = parseCallbackParams(url);
  if (params.error) {
    const detail = params.error_description ? `${params.error_description} (${params.error})` : params.error;
    console.error('[Auth] Mobile Google callback error:', detail);
    throw new Error(`Google 로그인 실패: ${detail} [auth/oauth-${params.error}]`);
  }
  const idToken = params.id_token;
  if (!idToken) return false;
  if (idToken === lastHandledToken) return true;
  if (inFlightToken?.token === idToken) return inFlightToken.promise;

  const promise = (async () => {
    console.log('[Auth] Completing mobile Google sign-in with id_token...');
    const cred = GoogleAuthProvider.credential(idToken);
    const res = await signInWithCredential(needAuth(), cred);
    lastHandledToken = idToken;
    console.log('[Auth] Google mobile sign-in success uid=' + res.user.uid);
    return true;
  })();

  inFlightToken = { token: idToken, promise };
  try {
    return await promise;
  } finally {
    if (inFlightToken?.token === idToken) inFlightToken = null;
  }
}

/** Google sign-in: Firebase popup/redirect on web, secure Vercel OAuth bridge -> credential on mobile APK. */
export async function signInWithGoogle() {
  const auth = needAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  if (Platform.OS === 'web') {
    console.log('[Auth] Starting web Google sign-in (popup)...');
    try {
      const res = await signInWithPopup(auth, provider);
      console.log('[Auth] Web Google sign-in success uid=' + res.user.uid);
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        console.warn('[Auth] Popup unavailable (' + code + '), falling back to redirect...');
        await signInWithRedirect(auth, provider);
        return;
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        console.log('[Auth] Web Google popup dismissed (' + code + ')');
        return;
      }
      throw new Error(formatAuthError(e, 'google-web'));
    }
    return;
  }

  // Mobile (Android APK / iOS): open Vercel OAuth bridge in system browser and receive id_token via deep link.
  const rawRedirect = Linking.createURL('auth');
  const redirectUri = rawRedirect.startsWith('exp://') ? rawRedirect : 'momoring://auth';
  const base = (process.env.EXPO_PUBLIC_MOBILE_AUTH_URL || DEFAULT_MOBILE_AUTH_URL).replace(/\/+$/, '');
  const authUrl = `${base}?redirect=${encodeURIComponent(redirectUri)}`;
  console.log('[Auth] Opening mobile Google OAuth:', base, '-> redirectUri:', redirectUri);

  try {
    const res = await WebBrowser.openAuthSessionAsync(authUrl, redirectUri);
    console.log('[Auth] Mobile auth session result:', res.type);
    if (res.type === 'cancel' || res.type === 'dismiss') return;
    if (res.type === 'success' && res.url) {
      const ok = await completeMobileGoogleUrl(res.url);
      if (!ok) {
        throw new Error('Google 로그인 토큰을 받지 못했어요. 다시 시도해 주세요. [auth/missing-id-token]');
      }
      return;
    }
    throw new Error(`Google 로그인 창이 정상적으로 완료되지 않았어요. (${res.type}) [auth/session-${res.type}]`);
  } catch (e) {
    throw new Error(formatAuthError(e, 'google-mobile'));
  }
}

/** Apple sign-in: native Apple sheet on iOS, Firebase popup on web. */
export async function signInWithApple() {
  const auth = needAuth();
  const provider = new OAuthProvider('apple.com');
  provider.addScope('email');
  provider.addScope('name');
  if (Platform.OS === 'web') {
    try {
      await signInWithPopup(auth, provider);
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        await signInWithRedirect(auth, provider);
        return;
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
      throw new Error(formatAuthError(e, 'apple-web'));
    }
    return;
  }
  if (Platform.OS !== 'ios') throw new Error('Apple 로그인은 iOS와 웹에서만 지원됩니다.');
  try {
    const cred = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
    if (!cred.identityToken) throw new Error('No identity token from Apple.');
    const oauthCred = provider.credential({ idToken: cred.identityToken });
    const res = await signInWithCredential(auth, oauthCred);
    const name = [cred.fullName?.givenName, cred.fullName?.familyName].filter(Boolean).join(' ');
    if (name && !res.user.displayName) await updateProfile(res.user, { displayName: name });
  } catch (e) {
    if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return;
    throw new Error(formatAuthError(e, 'apple-ios'));
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    await signInWithEmailAndPassword(needAuth(), email, password);
  } catch (e) {
    throw new Error(formatAuthError(e, 'email-in'));
  }
}

/** Returns false because Firebase immediately signs the user in after email/password registration. */
export async function signUpWithEmail(email: string, password: string) {
  try {
    await createUserWithEmailAndPassword(needAuth(), email, password);
    return false;
  } catch (e) {
    throw new Error(formatAuthError(e, 'email-up'));
  }
}

export async function signOut() {
  lastHandledToken = '';
  inFlightToken = null;
  if (firebaseAuth) await firebaseSignOut(firebaseAuth);
}

type AuthCtx = {
  session: AppSession | null;
  ready: boolean;
  isAdmin: boolean;
  enabled: boolean;
  completingAuth: boolean;
  authError: string | null;
  clearAuthError: () => void;
  getIdToken: () => Promise<string | undefined>;
};
const Ctx = createContext<AuthCtx>({
  session: null,
  ready: false,
  isAdmin: false,
  enabled: false,
  completingAuth: false,
  authError: null,
  clearAuthError: () => {},
  getIdToken: async () => undefined,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AppSession | null>(null);
  const [ready, setReady] = useState(!firebaseEnabled);
  const [adminOf, setAdminOf] = useState<string | null>(null);
  const [completingAuth, setCompletingAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  useEffect(() => {
    if (!firebaseAuth) return;
    const unsub = onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user) {
        console.log('[Auth] state changed: signed out');
        setSession(null);
        setAdminOf(null);
        setReady(true);
        return;
      }
      console.log('[Auth] state changed: signed in uid=' + user.uid);
      const token = await user.getIdToken().catch(() => undefined);
      setAuthError(null);
      setSession(mapUser(user, token));
      setReady(true);
    });
    return () => unsub();
  }, []);

  // Complete web redirect sign-in results (popup-blocked fallback) and surface errors to LoginScreen.
  useEffect(() => {
    if (!firebaseAuth || Platform.OS !== 'web') return;
    getRedirectResult(firebaseAuth)
      .then((res) => {
        if (res?.user) console.log('[Auth] Web redirect sign-in success uid=' + res.user.uid);
      })
      .catch((e) => {
        setAuthError(formatAuthError(e, 'web-redirect-result'));
      });
  }, []);

  // Listen for OS deep-link returns on mobile in case the browser returns outside openAuthSessionAsync.
  useEffect(() => {
    if (!firebaseAuth || Platform.OS === 'web') return;
    const handle = (url: string | null) => {
      if (!url || (!url.startsWith('momoring://') && !url.startsWith('exp://'))) return;
      setCompletingAuth(true);
      completeMobileGoogleUrl(url)
        .catch((e) => {
          setAuthError(formatAuthError(e, 'mobile-deeplink'));
        })
        .finally(() => {
          setCompletingAuth(false);
        });
    };
    Linking.getInitialURL().then(handle).catch(() => {});
    const sub = Linking.addEventListener('url', ({ url }) => handle(url));
    return () => sub.remove();
  }, []);

  // Admins are listed in Firestore collection `momoring_admins/{uid}` (read-only from clients).
  const uid = session?.user.id;
  useEffect(() => {
    if (!firestoreDb || !uid) return;
    let alive = true;
    getDoc(doc(firestoreDb, 'momoring_admins', uid))
      .then((snap) => { if (alive) setAdminOf(snap.exists() ? uid : null); })
      .catch(() => { if (alive) setAdminOf(null); });
    return () => { alive = false; };
  }, [uid]);

  // Explicit production admin email allowlist (paired with Firestore security rules).
  const ADMIN_EMAILS = new Set(['kylieyoo55@gmail.com']);
  const emailLower = session?.user.email?.trim().toLowerCase();
  // Development servers only: the account named in .env.local is an admin for testing.
  const devEmail = __DEV__ ? process.env.EXPO_PUBLIC_DEV_ADMIN_EMAIL?.trim().toLowerCase() : undefined;
  const isAdmin = !!uid && (
    adminOf === uid ||
    (!!emailLower && ADMIN_EMAILS.has(emailLower)) ||
    (!!devEmail && emailLower === devEmail)
  );

  const getIdToken = async () => {
    const u = firebaseAuth?.currentUser;
    if (!u) return undefined;
    return u.getIdToken(true).catch(() => undefined);
  };

  return (
    <Ctx.Provider value={{ session, ready, isAdmin, enabled: firebaseEnabled, completingAuth, authError, clearAuthError, getIdToken }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
