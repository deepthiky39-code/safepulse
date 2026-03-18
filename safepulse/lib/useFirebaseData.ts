'use client';
import { useState, useEffect } from 'react';
import { subscribeWorkers, subscribeAlerts, subscribeVitals } from './firebaseData';
import { workers as mockWorkers, alerts as mockAlerts } from './mockData';
import type { Worker, Alert } from './mockData';

const isFirebaseConfigured =
  typeof process.env.NEXT_PUBLIC_FIREBASE_API_KEY === 'string' &&
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'your_api_key';

// ─── Workers hook ─────────────────────────────────────────────────────────────
export function useWorkers() {
  const [data,    setData]    = useState<Worker[]>(mockWorkers);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsub = subscribeWorkers((w) => { setData(w); setLoading(false); });
    return unsub;
  }, []);

  return { workers: data, loading };
}

// ─── Alerts hook ──────────────────────────────────────────────────────────────
export function useAlerts() {
  const [data,    setData]    = useState<Alert[]>(mockAlerts);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsub = subscribeAlerts((a) => { setData(a); setLoading(false); });
    return unsub;
  }, []);

  return { alerts: data, loading };
}

// ─── Single worker live vitals hook ──────────────────────────────────────────
export function useWorkerVitals(workerId: string, fallback: Worker['vitals']) {
  const [vitals, setVitals] = useState<Worker['vitals']>(fallback);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsub = subscribeVitals(workerId, setVitals);
    return unsub;
  }, [workerId]);

  return vitals;
}

export { isFirebaseConfigured };
