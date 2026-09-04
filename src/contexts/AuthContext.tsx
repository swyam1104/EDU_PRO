import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType, checkRedirectLogin } from '../firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAuthReady: boolean;
  isDemoUser: boolean;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  completeProfile: (data: Omit<UserProfile, 'uid' | 'email' | 'createdAt' | 'updatedAt' | 'isPremium'>) => Promise<void>;
  loginAsDemoStudent: (customData?: Partial<UserProfile>) => void;
  logoutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_STORAGE_KEY = 'edupro_demo_profile_v1';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isDemoUser, setIsDemoUser] = useState(false);

  // Check for existing demo session
  useEffect(() => {
    try {
      const savedDemo = localStorage.getItem(DEMO_STORAGE_KEY);
      if (savedDemo) {
        const parsed = JSON.parse(savedDemo) as UserProfile;
        if (parsed?.uid?.startsWith('demo-')) {
          setProfile(parsed);
          setUser({
            uid: parsed.uid,
            displayName: parsed.name,
            email: parsed.email,
            photoURL: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&h=150&auto=format&fit=crop',
            emailVerified: true,
            isAnonymous: false,
            metadata: {},
            providerData: [],
            refreshToken: '',
            tenantId: null,
            delete: async () => {},
            getIdToken: async () => '',
            getIdTokenResult: async () => ({} as any),
            reload: async () => {},
            toJSON: () => ({})
          } as unknown as User);
          setIsDemoUser(true);
          setIsAuthReady(true);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn("Could not load demo profile:", e);
    }
  }, []);

  // Handle Firebase redirect result (for mobile / redirect logins)
  useEffect(() => {
    checkRedirectLogin().then((result) => {
      if (result?.user) {
        setUser(result.user);
        setIsDemoUser(false);
      }
    }).catch((err) => {
      console.error("Firebase redirect login error:", err);
    });
  }, []);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      // If we already have an active demo user, don't overwrite with null
      if (!currentUser && isDemoUser) {
        return;
      }
      
      if (currentUser) {
        setIsDemoUser(false);
        try {
          localStorage.removeItem(DEMO_STORAGE_KEY);
        } catch (_) {}
      }

      setUser(currentUser);
      setIsAuthReady(true);
      if (!currentUser && !isDemoUser) {
        setProfile(null);
        setLoading(false);
      }
    }, (error) => {
      console.error("Auth State Error:", error);
      setIsAuthReady(true);
      setLoading(false);
    });

    // Safety timeout for iOS/Safari where onAuthStateChanged might hang
    const timeout = setTimeout(() => {
      setIsAuthReady((ready) => {
        if (!ready) {
          console.warn("Auth initialization timed out. Forcing ready state.");
          return true;
        }
        return ready;
      });
      setLoading((load) => {
        if (load) return false;
        return load;
      });
    }, 4000);

    return () => {
      unsubscribeAuth();
      clearTimeout(timeout);
    };
  }, [isDemoUser]);

  useEffect(() => {
    if (!user) return;
    if (isDemoUser) return; // Demo users handle profile locally

    const profileRef = doc(db, 'users', user.uid);
    const unsubscribeProfile = onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    }, (error) => {
      console.warn("Could not fetch user profile from Firestore:", error);
      setLoading(false);
    });

    return () => unsubscribeProfile();
  }, [user, isDemoUser]);

  const loginAsDemoStudent = (customData?: Partial<UserProfile>) => {
    const demoProfile: UserProfile = {
      uid: 'demo-student-lpu',
      name: customData?.name || 'Swayam Kumar',
      registrationId: customData?.registrationId || '12215019',
      university: 'Lovely Professional University',
      branch: customData?.branch || 'Computer Science & Engineering',
      year: customData?.year || '3rd',
      email: customData?.email || 'swayam.kumar@lpu.in',
      isPremium: true,
      createdAt: new Date().toISOString() as any,
      updatedAt: new Date().toISOString() as any,
      ...customData
    };

    const mockUser = {
      uid: demoProfile.uid,
      displayName: demoProfile.name,
      email: demoProfile.email,
      photoURL: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&h=150&auto=format&fit=crop',
      emailVerified: true,
      isAnonymous: false,
      metadata: {},
      providerData: [],
      refreshToken: '',
      tenantId: null,
      delete: async () => {},
      getIdToken: async () => '',
      getIdTokenResult: async () => ({} as any),
      reload: async () => {},
      toJSON: () => ({})
    } as unknown as User;

    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoProfile));
    } catch (_) {}

    setUser(mockUser);
    setProfile(demoProfile);
    setIsDemoUser(true);
    setIsAuthReady(true);
    setLoading(false);
  };

  const logoutUser = async () => {
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
    } catch (_) {}
    setIsDemoUser(false);
    setUser(null);
    setProfile(null);
    await auth.signOut();
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!user) return;

    if (isDemoUser) {
      const updated = { ...profile, ...data, updatedAt: new Date().toISOString() as any } as UserProfile;
      setProfile(updated);
      try {
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(updated));
      } catch (_) {}
      return;
    }

    const profileRef = doc(db, 'users', user.uid);
    try {
      await setDoc(profileRef, {
        ...data,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const completeProfile = async (data: Omit<UserProfile, 'uid' | 'email' | 'createdAt' | 'updatedAt' | 'isPremium'>) => {
    if (!user) return;

    if (isDemoUser) {
      const newProfile: UserProfile = {
        ...data,
        uid: user.uid,
        email: user.email || 'student@lpu.in',
        isPremium: true,
        createdAt: new Date().toISOString() as any,
        updatedAt: new Date().toISOString() as any,
      };
      setProfile(newProfile);
      try {
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(newProfile));
      } catch (_) {}
      return;
    }

    const profileRef = doc(db, 'users', user.uid);
    try {
      const newProfile: UserProfile = {
        ...data,
        uid: user.uid,
        email: user.email || '',
        isPremium: true,
        createdAt: serverTimestamp() as any,
        updatedAt: serverTimestamp() as any,
      };
      await setDoc(profileRef, newProfile);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      profile, 
      loading, 
      isAuthReady, 
      isDemoUser,
      updateProfile, 
      completeProfile,
      loginAsDemoStudent,
      logoutUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
