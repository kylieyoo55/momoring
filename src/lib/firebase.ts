// Modular Firebase v9+ initialization for Momoring (Auth + Cloud Firestore).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import * as FirebaseAuth from 'firebase/auth';
import type { Auth, Persistence } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';
import { Platform } from 'react-native';

// On production web (Vercel), use the same-origin /__/auth/* proxy so OAuth redirects avoid third-party storage partitioning.
const isProdWebHost =
  Platform.OS === 'web' &&
  typeof window !== 'undefined' &&
  window.location.hostname === 'momoring.vercel.app';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: isProdWebHost ? 'momoring.vercel.app' : process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseEnabled = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

export const firebaseApp: FirebaseApp | null = firebaseEnabled
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

function createAuth(app: FirebaseApp): Auth {
  if (Platform.OS === 'web') return FirebaseAuth.getAuth(app);
  try {
    const getRNP = (
      FirebaseAuth as unknown as {
        getReactNativePersistence?: (storage: typeof AsyncStorage) => Persistence;
      }
    ).getReactNativePersistence;
    if (typeof getRNP === 'function') {
      return FirebaseAuth.initializeAuth(app, { persistence: getRNP(AsyncStorage) });
    }
  } catch {
    // Already initialized (e.g. Fast Refresh) — fall back to getAuth(app).
  }
  return FirebaseAuth.getAuth(app);
}

export const firebaseAuth: Auth | null = firebaseApp ? createAuth(firebaseApp) : null;
export const firestoreDb: Firestore | null = firebaseApp ? getFirestore(firebaseApp) : null;
export const firebaseStorage: FirebaseStorage | null =
  firebaseApp && firebaseConfig.storageBucket ? getStorage(firebaseApp) : null;
