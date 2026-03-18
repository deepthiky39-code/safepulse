import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import type { UserRole } from './mockData';

// ─── Sign Up ──────────────────────────────────────────────────────────────────
export async function signUp(name: string, email: string, password: string, role: UserRole) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });

  // Store role + profile in Firestore
  await setDoc(doc(db, 'users', cred.user.uid), {
    name,
    email,
    role,
    createdAt: serverTimestamp(),
    status: 'safe',
  });

  return cred.user;
}

// ─── Sign In ──────────────────────────────────────────────────────────────────
export async function signIn(email: string, password: string) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

// ─── Sign Out ─────────────────────────────────────────────────────────────────
export async function logOut() {
  await signOut(auth);
}

// ─── Get user role from Firestore ─────────────────────────────────────────────
export async function getUserRole(uid: string): Promise<UserRole> {
  const snap = await getDoc(doc(db, 'users', uid));
  if (snap.exists()) return snap.data().role as UserRole;
  return 'worker';
}

// ─── Auth state listener ──────────────────────────────────────────────────────
export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
