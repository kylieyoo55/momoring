import type { Session } from '@supabase/supabase-js';
import * as AppleAuthentication from 'expo-apple-authentication';
import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { supabase } from './supabase';

WebBrowser.maybeCompleteAuthSession(); // needed on web only

/** Where Google/Apple send the user back: momoring://… in the app, the site origin on the web. */
const redirectTo = Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.origin : makeRedirectUri();

/** Reads access_token / refresh_token / error from both the ?query and the #fragment of a URL. */
function urlParams(u: string) {
  const out: Record<string, string> = {};
  const parts = [u.split('?')[1]?.split('#')[0], u.split('#')[1]];
  for (const part of parts) {
    if (!part) continue;
    for (const kv of part.split('&')) {
      const [k, v = ''] = kv.split('=');
      if (k) out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' '));
    }
  }
  return out;
}

function need() {
  if (!supabase) throw new Error('Supabase is not configured (EXPO_PUBLIC_SUPABASE_URL / _PUBLISHABLE_KEY).');
  return supabase;
}

/** Google or Apple through the browser (Supabase OAuth). */
async function oauth(provider: 'google' | 'apple') {
  const sb = need();
  if (Platform.OS === 'web') {
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo } });
    if (error) throw error;
    return; // the page navigates to the provider
  }
  const { data, error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo, skipBrowserRedirect: true } });
  if (error) throw error;
  const res = await WebBrowser.openAuthSessionAsync(data?.url ?? '', redirectTo);
  if (res.type !== 'success') return; // cancelled
  const params = urlParams(res.url);
  if (params.error) throw new Error(params.error_description || params.error);
  const { access_token, refresh_token } = params;
  if (!access_token) return;
  const { error: e2 } = await sb.auth.setSession({ access_token, refresh_token });
  if (e2) throw e2;
}

export const signInWithGoogle = () => oauth('google');

/** Native Apple sheet on iPhone, browser flow elsewhere. */
export async function signInWithApple() {
  const sb = need();
  if (Platform.OS !== 'ios') return oauth('apple');
  try {
    const cred = await AppleAuthentication.signInAsync({
      requestedScopes: [AppleAuthentication.AppleAuthenticationScope.FULL_NAME, AppleAuthentication.AppleAuthenticationScope.EMAIL],
    });
    if (!cred.identityToken) throw new Error('No identity token from Apple.');
    const { error } = await sb.auth.signInWithIdToken({ provider: 'apple', token: cred.identityToken });
    if (error) throw error;
    // Apple gives the name only on the first sign-in: keep it.
    const name = [cred.fullName?.givenName, cred.fullName?.familyName].filter(Boolean).join(' ');
    if (name) await sb.auth.updateUser({ data: { full_name: name } });
  } catch (e) {
    if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return;
    throw e;
  }
}

export async function signInWithEmail(email: string, password: string) {
  const { error } = await need().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

/** Returns true when Supabase wants the user to confirm the address by email first. */
export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await need().auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
  if (error) throw error;
  return !data.session;
}

export async function signOut() {
  await supabase?.auth.signOut();
}

type AuthCtx = { session: Session | null; ready: boolean; isAdmin: boolean; enabled: boolean };
const Ctx = createContext<AuthCtx>({ session: null, ready: false, isAdmin: false, enabled: false });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!supabase);
  const [adminOf, setAdminOf] = useState<string | null>(null); // user id confirmed as admin

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  // Admins are listed in the momoring_admins table (see supabase/migrations).
  const uid = session?.user.id;
  useEffect(() => {
    if (!supabase || !uid) return;
    supabase.from('momoring_admins').select('user_id').eq('user_id', uid).maybeSingle()
      .then(({ data }) => setAdminOf(data ? uid : null));
  }, [uid]);
  // Development servers only: the account named in .env.local is an admin for testing, without a database row.
  // Release builds ignore it (__DEV__ is false there).
  const devEmail = __DEV__ ? process.env.EXPO_PUBLIC_DEV_ADMIN_EMAIL : undefined;
  const isAdmin = !!uid && (adminOf === uid || (!!devEmail && session?.user.email === devEmail));

  return <Ctx.Provider value={{ session, ready, isAdmin, enabled: !!supabase }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
