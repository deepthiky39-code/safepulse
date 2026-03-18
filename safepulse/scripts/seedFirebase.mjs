/**
 * Run ONCE to seed Firestore + RTDB with mock data.
 *
 * Usage (from safepulse/ folder):
 *   node scripts/seedFirebase.mjs
 *
 * Requires: NEXT_PUBLIC_* values set in .env.local
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { initializeApp } from 'firebase/app';
import { getFirestore, setDoc, doc } from 'firebase/firestore';
import { getDatabase, ref, set } from 'firebase/database';

// Parse .env.local manually (no dotenv dependency needed)
const envPath = resolve(process.cwd(), '.env.local');
const envVars = {};
try {
  readFileSync(envPath, 'utf8').split('\n').forEach((line) => {
    const [k, ...v] = line.split('=');
    if (k && !k.startsWith('#')) envVars[k.trim()] = v.join('=').trim();
  });
} catch { console.warn('No .env.local found — using process.env'); }

const cfg = {
  apiKey:            envVars.NEXT_PUBLIC_FIREBASE_API_KEY            || process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        envVars.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN        || process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL:       envVars.NEXT_PUBLIC_FIREBASE_DATABASE_URL       || process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId:         envVars.NEXT_PUBLIC_FIREBASE_PROJECT_ID         || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     envVars.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET     || process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: envVars.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID|| process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             envVars.NEXT_PUBLIC_FIREBASE_APP_ID             || process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const workers = [
  { id:'w1', name:'Alex Johnson',  avatar:'AJ', role:'Field Engineer',  zone:'Zone A - Sector 3', status:'safe',     location:{lat:40.7128,lng:-74.006,label:'Zone A'},  lastUpdated:'2 sec ago' },
  { id:'w2', name:'Maria Santos',  avatar:'MS', role:'Safety Officer',  zone:'Zone B - Sector 1', status:'warning',  location:{lat:40.7148,lng:-74.009,label:'Zone B'},  lastUpdated:'5 sec ago' },
  { id:'w3', name:'David Kim',     avatar:'DK', role:'Technician',      zone:'Zone C - Sector 2', status:'critical', location:{lat:40.7108,lng:-74.003,label:'Zone C'},  lastUpdated:'1 sec ago' },
  { id:'w4', name:'Sarah Chen',    avatar:'SC', role:'Operator',        zone:'Zone A - Sector 1', status:'safe',     location:{lat:40.7138,lng:-74.007,label:'Zone A'},  lastUpdated:'3 sec ago' },
  { id:'w5', name:'James Wilson',  avatar:'JW', role:'Maintenance',     zone:'Zone D - Sector 4', status:'warning',  location:{lat:40.7118,lng:-74.011,label:'Zone D'},  lastUpdated:'8 sec ago' },
];

const vitals = {
  w1: { heartRate:72,  temperature:36.8, gasLevel:12, oxygenLevel:98 },
  w2: { heartRate:98,  temperature:37.9, gasLevel:35, oxygenLevel:95 },
  w3: { heartRate:128, temperature:39.2, gasLevel:78, oxygenLevel:88 },
  w4: { heartRate:68,  temperature:36.5, gasLevel:8,  oxygenLevel:99 },
  w5: { heartRate:105, temperature:38.1, gasLevel:42, oxygenLevel:93 },
};

const alerts = [
  { id:'a1', workerId:'w3', workerName:'David Kim',    type:'gas',        severity:'critical', message:'Dangerous gas level: 78 ppm',           timestamp:'2 min ago', resolved:false },
  { id:'a2', workerId:'w3', workerName:'David Kim',    type:'heart_rate', severity:'critical', message:'Abnormal heart rate: 128 BPM',           timestamp:'3 min ago', resolved:false },
  { id:'a3', workerId:'w2', workerName:'Maria Santos', type:'gas',        severity:'warning',  message:'Elevated gas level: 35 ppm',             timestamp:'8 min ago', resolved:false },
  { id:'a4', workerId:'w5', workerName:'James Wilson', type:'heart_rate', severity:'warning',  message:'Elevated heart rate: 105 BPM',           timestamp:'12 min ago',resolved:false },
  { id:'a5', workerId:'w1', workerName:'Alex Johnson', type:'gas',        severity:'info',     message:'Gas sensor calibration completed',       timestamp:'1 hr ago',  resolved:true  },
];

const app  = initializeApp(cfg);
const db   = getFirestore(app);
const rtdb = getDatabase(app);

async function seed() {
  console.log('\n🌱 Seeding Firestore workers...');
  for (const w of workers) {
    await setDoc(doc(db, 'workers', w.id), w);
    await set(ref(rtdb, `vitals/${w.id}`), vitals[w.id]);
    console.log(`  ✓ ${w.name}`);
  }

  console.log('\n🌱 Seeding Firestore alerts...');
  for (const a of alerts) {
    const { id, ...data } = a;
    await setDoc(doc(db, 'alerts', id), { ...data, createdAt: new Date() });
    console.log(`  ✓ Alert ${id}`);
  }

  console.log('\n✅ Firebase seeded successfully!\n');
  process.exit(0);
}

seed().catch((e) => { console.error('❌', e.message); process.exit(1); });
