'use client';
import { useState } from 'react';
import { workers } from '@/lib/mockData';
import StatusBadge from './StatusBadge';

interface Props {
  selectedWorkerId?: string;
  onWorkerClick?: (id: string) => void;
}

const positions: Record<string, { x: number; y: number }> = {
  w1: { x: 32, y: 28 },
  w2: { x: 62, y: 44 },
  w3: { x: 22, y: 62 },
  w4: { x: 72, y: 22 },
  w5: { x: 50, y: 72 },
};

const pinColor = (status: string) =>
  status === 'critical' ? '#ff375f' : status === 'warning' ? '#ffd60a' : '#30d158';

export default function MockMap({ selectedWorkerId, onWorkerClick }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId     = hoveredId || selectedWorkerId;
  const activeWorker = activeId ? workers.find((w) => w.id === activeId) : null;

  return (
    <div
      className="relative overflow-hidden"
      style={{
        height: 300,
        background: 'rgba(10,10,20,0.8)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
      }}
    >
      {/* Grid */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.06 }}>
        <defs>
          <pattern id="map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#00f5ff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-grid)" />
      </svg>

      {/* Scan line */}
      <div
        style={{
          position: 'absolute', left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.5), transparent)',
          animation: 'scan 5s linear infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Zone labels */}
      {[
        { label: 'ZONE A', x: '28%', y: '14%' },
        { label: 'ZONE B', x: '58%', y: '34%' },
        { label: 'ZONE C', x: '16%', y: '56%' },
        { label: 'ZONE D', x: '46%', y: '66%' },
      ].map((z) => (
        <span
          key={z.label}
          style={{
            position: 'absolute', left: z.x, top: z.y,
            fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
            color: 'rgba(0,245,255,0.2)',
            pointerEvents: 'none',
          }}
        >
          {z.label}
        </span>
      ))}

      {/* Worker pins */}
      {workers.map((worker) => {
        const pos    = positions[worker.id];
        const color  = pinColor(worker.status);
        const active = activeId === worker.id;

        return (
          <button
            key={worker.id}
            aria-label={worker.name}
            onMouseEnter={() => setHoveredId(worker.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onWorkerClick?.(worker.id)}
            style={{
              position: 'absolute',
              left: `${pos.x}%`, top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 8,
            }}
          >
            {/* Pulse ring */}
            <span
              style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                background: color,
                opacity: 0.25,
                animation: 'pulse-ring 2.5s ease-out infinite',
                transform: 'scale(1.8)',
              }}
            />
            {/* Dot */}
            <div
              style={{
                width: active ? 14 : 10,
                height: active ? 14 : 10,
                borderRadius: '50%',
                background: color,
                border: '2px solid rgba(255,255,255,0.8)',
                boxShadow: `0 0 12px ${color}, 0 0 24px ${color}60`,
                transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
                position: 'relative', zIndex: 1,
              }}
            />
            {/* Label */}
            <span
              style={{
                position: 'absolute', top: -18, left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 9, fontWeight: 700,
                color, whiteSpace: 'nowrap',
                letterSpacing: '0.02em',
              }}
            >
              {worker.avatar}
            </span>
          </button>
        );
      })}

      {/* Detail popup */}
      {activeWorker && (
        <div
          className="animate-slide-up"
          style={{
            position: 'absolute', bottom: 12, left: 12, right: 12,
            background: 'rgba(18,18,20,0.95)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 16,
            padding: '12px 14px',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.015em' }}>
                {activeWorker.name}
              </p>
              <p style={{ fontSize: 11, color: '#48484a', marginTop: 2 }}>{activeWorker.location.label}</p>
            </div>
            <StatusBadge status={activeWorker.status} size="sm" />
          </div>
          <div className="flex gap-4 mt-2.5">
            {[
              { emoji: '❤️', val: `${activeWorker.vitals.heartRate} bpm` },
              { emoji: '🌡️', val: `${activeWorker.vitals.temperature}°C` },
              { emoji: '💨', val: `${activeWorker.vitals.gasLevel} ppm` },
              { emoji: '🫁', val: `${activeWorker.vitals.oxygenLevel}%` },
            ].map(({ emoji, val }) => (
              <span key={val} style={{ fontSize: 11, color: '#86868b' }}>
                {emoji} {val}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Coordinates watermark */}
      <div style={{ position: 'absolute', top: 12, right: 14, textAlign: 'right' }}>
        <p style={{ fontSize: 9, color: 'rgba(0,245,255,0.25)', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
          40.7128° N
        </p>
        <p style={{ fontSize: 9, color: 'rgba(0,245,255,0.25)', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
          74.0060° W
        </p>
      </div>
    </div>
  );
}
