'use client';
import { Heart, Thermometer, Wind, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import type { Worker } from '@/lib/mockData';

interface Props { worker: Worker; onClick?: () => void; }

const vitalsConfig = [
  { key: 'heartRate'   as const, icon: Heart,       color: '#ff375f', unit: 'bpm' },
  { key: 'temperature' as const, icon: Thermometer, color: '#ff9f0a', unit: '°C'  },
  { key: 'gasLevel'    as const, icon: Wind,        color: '#00f5ff', unit: 'ppm' },
];

const avatarColors: Record<Worker['status'], { bg: string; text: string }> = {
  safe:     { bg: 'rgba(48,209,88,0.12)',  text: '#30d158' },
  warning:  { bg: 'rgba(255,214,10,0.12)', text: '#ffd60a' },
  critical: { bg: 'rgba(255,55,95,0.12)',  text: '#ff375f' },
};

export default function WorkerCard({ worker, onClick }: Props) {
  const { vitals, status } = worker;
  const av = avatarColors[status];

  return (
    <button
      onClick={onClick}
      className="w-full text-left transition-all duration-200 active:scale-[0.99]"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${status === 'critical' ? 'rgba(255,55,95,0.2)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 20,
        padding: '16px',
        boxShadow: status === 'critical' ? '0 4px 24px rgba(255,55,95,0.1)' : 'none',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-2xl text-sm font-bold"
            style={{ width: 42, height: 42, background: av.bg, color: av.text, letterSpacing: '-0.01em' }}
          >
            {worker.avatar}
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.02em' }}>
              {worker.name}
            </p>
            <p style={{ fontSize: 12, color: '#48484a', marginTop: 1 }}>{worker.zone}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={status} size="sm" />
          <ChevronRight size={14} style={{ color: '#48484a' }} />
        </div>
      </div>

      {/* Vitals row */}
      <div className="grid grid-cols-4 gap-2">
        {vitalsConfig.map(({ key, icon: Icon, color, unit }) => (
          <div
            key={key}
            className="flex flex-col items-center gap-1.5 rounded-2xl py-2.5"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <Icon size={12} style={{ color }} strokeWidth={2.2} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.02em', lineHeight: 1 }}>
              {vitals[key]}
            </span>
            <span style={{ fontSize: 9, color: '#48484a', fontWeight: 600, letterSpacing: '0.02em' }}>
              {unit}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3">
        <span style={{ fontSize: 11, color: '#48484a' }}>{worker.role}</span>
        <span style={{ fontSize: 11, color: '#48484a' }}>Updated {worker.lastUpdated}</span>
      </div>
    </button>
  );
}
