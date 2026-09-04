import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithRedirect, 
  getRedirectResult, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, updateDoc, collection, addDoc, query, orderBy, limit, onSnapshot, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Connection Test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. The client appears to be offline or the configuration is incorrect.");
    }
  }
}
testConnection();

// Auth Helpers
export const loginWithGoogle = async (useRedirect = false) => {
  if (useRedirect) {
    return await signInWithRedirect(auth, googleProvider);
  }
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (error: any) {
    // If popup was blocked by browser, attempt redirect
    if (error?.code === 'auth/popup-blocked' || error?.code === 'auth/cancelled-popup-request') {
      console.warn("Popup blocked, falling back to signInWithRedirect...");
      return await signInWithRedirect(auth, googleProvider);
    }
    throw error;
  }
};

export const checkRedirectLogin = () => getRedirectResult(auth);
export const logout = () => signOut(auth);

export interface AuthErrorInfo {
  code: string;
  message: string;
  isUnauthorizedDomain: boolean;
  domain?: string;
  solution?: string;
}

export function formatAuthError(error: any): AuthErrorInfo {
  const code = error?.code || 'unknown';
  const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';

  if (code === 'auth/unauthorized-domain') {
    return {
      code,
      message: `Domain "${currentDomain}" is not authorized in Firebase.`,
      isUnauthorizedDomain: true,
      domain: currentDomain,
      solution: `To fix this permanently, open Firebase Console > Authentication > Settings > Authorized Domains, and add "${currentDomain}". In the meantime, you can use Demo Access below.`
    };
  }

  if (code === 'auth/popup-blocked') {
    return {
      code,
      message: 'Sign-in popup was blocked by your browser.',
      isUnauthorizedDomain: false,
      solution: 'Please enable popups for this site or use the redirect sign-in option.'
    };
  }

  if (code === 'auth/popup-closed-by-user') {
    return {
      code,
      message: 'Sign-in was closed before completing.',
      isUnauthorizedDomain: false,
      solution: 'Please click the button again and complete the Google sign-in window.'
    };
  }

  return {
    code,
    message: error?.message || 'Authentication error occurred.',
    isUnauthorizedDomain: false,
    solution: 'Please try again or use Quick Student Access.'
  };
}

// Error Handling Helper
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
