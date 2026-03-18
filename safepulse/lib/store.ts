'use client';
import { create } from 'zustand';
import type { UserRole } from './mockData';

interface AppState {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  currentUser: { name: string; email: string; role: UserRole; uid?: string } | null;
  login: (name: string, email: string, role: UserRole, uid?: string) => void;
  logout: () => void;
  alertCount: number;
  setAlertCount: (n: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  role: 'worker',
  setRole: (role) => set({ role }),
  isAuthenticated: false,
  currentUser: null,
  login: (name, email, role, uid) =>
    set({ isAuthenticated: true, currentUser: { name, email, role, uid }, role }),
  logout: () => set({ isAuthenticated: false, currentUser: null }),
  alertCount: 5,
  setAlertCount: (n) => set({ alertCount: n }),
}));
