/**
 * Firestore + Realtime Database helpers.
 *
 * Data structure:
 *   Firestore:
 *     /workers/{workerId}   — static worker profile + status
 *     /alerts/{alertId}     — alert documents
 *
 *   Realtime Database:
 *     /vitals/{workerId}    — live sensor readings (updated by IoT / simulator)
 */

import {
  collection, doc, onSnapshot, addDoc, updateDoc,
  serverTimestamp, query, orderBy, type Unsubscribe,
} from 'firebase/firestore';
import { ref, onValue, set, type DatabaseReference } from 'firebase/database';
import { db, rtdb } from './firebase';
import type { Worker, Alert, WorkerStatus } from './mockData';

// ─── Workers (Firestore) ──────────────────────────────────────────────────────
export function subscribeWorkers(callback: (workers: Worker[]) => void): Unsubscribe {
  return onSnapshot(collection(db, 'workers'), (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Worker));
    callback(data);
  });
}

// ─── Alerts (Firestore) ───────────────────────────────────────────────────────
export function subscribeAlerts(callback: (alerts: Alert[]) => void): Unsubscribe {
  const q = query(collection(db, 'alerts'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Alert));
    callback(data);
  });
}

export async function createAlert(alert: Omit<Alert, 'id' | 'timestamp'>) {
  await addDoc(collection(db, 'alerts'), {
    ...alert,
    createdAt: serverTimestamp(),
    timestamp: 'just now',
  });
}

export async function resolveAlert(alertId: string) {
  await updateDoc(doc(db, 'alerts', alertId), { resolved: true });
}

// ─── Live Vitals (Realtime Database) ─────────────────────────────────────────
export function subscribeVitals(
  workerId: string,
  callback: (vitals: Worker['vitals']) => void,
): () => void {
  const vitalsRef: DatabaseReference = ref(rtdb, `vitals/${workerId}`);
  const unsub = onValue(vitalsRef, (snap) => {
    if (snap.exists()) callback(snap.val() as Worker['vitals']);
  });
  return unsub;
}

// Write vitals (used by simulator / IoT device)
export async function writeVitals(workerId: string, vitals: Worker['vitals']) {
  await set(ref(rtdb, `vitals/${workerId}`), vitals);
}

// ─── Worker status update ─────────────────────────────────────────────────────
export async function updateWorkerStatus(workerId: string, status: WorkerStatus) {
  await updateDoc(doc(db, 'workers', workerId), { status });
}

// ─── SOS ─────────────────────────────────────────────────────────────────────
export async function sendSOS(workerId: string, workerName: string) {
  await createAlert({
    workerId,
    workerName,
    type: 'sos',
    severity: 'critical',
    message: `🚨 SOS triggered by ${workerName} — immediate assistance required`,
    resolved: false,
  });
  await updateWorkerStatus(workerId, 'critical');
}
