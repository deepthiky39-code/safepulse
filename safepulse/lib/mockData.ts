export type WorkerStatus = 'safe' | 'warning' | 'critical';
export type UserRole = 'worker' | 'supervisor';

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  role: string;
  zone: string;
  status: WorkerStatus;
  vitals: {
    heartRate: number;
    temperature: number;
    gasLevel: number;
    oxygenLevel: number;
  };
  location: { lat: number; lng: number; label: string };
  lastUpdated: string;
}

export interface Alert {
  id: string;
  workerId: string;
  workerName: string;
  type: 'heart_rate' | 'temperature' | 'gas' | 'sos' | 'oxygen';
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export const workers: Worker[] = [
  {
    id: 'w1',
    name: 'Alex Johnson',
    avatar: 'AJ',
    role: 'Field Engineer',
    zone: 'Zone A - Sector 3',
    status: 'safe',
    vitals: { heartRate: 72, temperature: 36.8, gasLevel: 12, oxygenLevel: 98 },
    location: { lat: 40.7128, lng: -74.006, label: 'Zone A' },
    lastUpdated: '2 sec ago',
  },
  {
    id: 'w2',
    name: 'Maria Santos',
    avatar: 'MS',
    role: 'Safety Officer',
    zone: 'Zone B - Sector 1',
    status: 'warning',
    vitals: { heartRate: 98, temperature: 37.9, gasLevel: 35, oxygenLevel: 95 },
    location: { lat: 40.7148, lng: -74.009, label: 'Zone B' },
    lastUpdated: '5 sec ago',
  },
  {
    id: 'w3',
    name: 'David Kim',
    avatar: 'DK',
    role: 'Technician',
    zone: 'Zone C - Sector 2',
    status: 'critical',
    vitals: { heartRate: 128, temperature: 39.2, gasLevel: 78, oxygenLevel: 88 },
    location: { lat: 40.7108, lng: -74.003, label: 'Zone C' },
    lastUpdated: '1 sec ago',
  },
  {
    id: 'w4',
    name: 'Sarah Chen',
    avatar: 'SC',
    role: 'Operator',
    zone: 'Zone A - Sector 1',
    status: 'safe',
    vitals: { heartRate: 68, temperature: 36.5, gasLevel: 8, oxygenLevel: 99 },
    location: { lat: 40.7138, lng: -74.007, label: 'Zone A' },
    lastUpdated: '3 sec ago',
  },
  {
    id: 'w5',
    name: 'James Wilson',
    avatar: 'JW',
    role: 'Maintenance',
    zone: 'Zone D - Sector 4',
    status: 'warning',
    vitals: { heartRate: 105, temperature: 38.1, gasLevel: 42, oxygenLevel: 93 },
    location: { lat: 40.7118, lng: -74.011, label: 'Zone D' },
    lastUpdated: '8 sec ago',
  },
];

export const alerts: Alert[] = [
  {
    id: 'a1',
    workerId: 'w3',
    workerName: 'David Kim',
    type: 'gas',
    severity: 'critical',
    message: 'Dangerous gas level detected: 78 ppm (threshold: 50 ppm)',
    timestamp: '2 min ago',
    resolved: false,
  },
  {
    id: 'a2',
    workerId: 'w3',
    workerName: 'David Kim',
    type: 'heart_rate',
    severity: 'critical',
    message: 'Abnormal heart rate: 128 BPM (threshold: 120 BPM)',
    timestamp: '3 min ago',
    resolved: false,
  },
  {
    id: 'a3',
    workerId: 'w3',
    workerName: 'David Kim',
    type: 'temperature',
    severity: 'critical',
    message: 'High body temperature: 39.2°C (threshold: 38.5°C)',
    timestamp: '3 min ago',
    resolved: false,
  },
  {
    id: 'a4',
    workerId: 'w2',
    workerName: 'Maria Santos',
    type: 'gas',
    severity: 'warning',
    message: 'Elevated gas level: 35 ppm — approaching danger zone',
    timestamp: '8 min ago',
    resolved: false,
  },
  {
    id: 'a5',
    workerId: 'w5',
    workerName: 'James Wilson',
    type: 'heart_rate',
    severity: 'warning',
    message: 'Elevated heart rate: 105 BPM — monitor closely',
    timestamp: '12 min ago',
    resolved: false,
  },
  {
    id: 'a6',
    workerId: 'w2',
    workerName: 'Maria Santos',
    type: 'temperature',
    severity: 'warning',
    message: 'Slightly elevated temperature: 37.9°C',
    timestamp: '15 min ago',
    resolved: false,
  },
  {
    id: 'a7',
    workerId: 'w1',
    workerName: 'Alex Johnson',
    type: 'gas',
    severity: 'info',
    message: 'Gas sensor calibration completed successfully',
    timestamp: '1 hr ago',
    resolved: true,
  },
];

export const heartRateHistory = [
  { time: '10:00', value: 68 },
  { time: '10:05', value: 72 },
  { time: '10:10', value: 75 },
  { time: '10:15', value: 70 },
  { time: '10:20', value: 73 },
  { time: '10:25', value: 72 },
  { time: '10:30', value: 74 },
];

export const gasHistory = [
  { time: '10:00', value: 8 },
  { time: '10:05', value: 10 },
  { time: '10:10', value: 9 },
  { time: '10:15', value: 11 },
  { time: '10:20', value: 12 },
  { time: '10:25', value: 12 },
  { time: '10:30', value: 12 },
];
