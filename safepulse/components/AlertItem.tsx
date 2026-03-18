'use client';
import { Heart, Thermometer, Wind, AlertTriangle, Activity } from 'lucide-react';
import type { Alert } from '@/lib/mockData';

interface Props { alert: Alert; }

const typeConfig = {
  heart_rate:  { icon: Heart,          color: '#ff375f', label: 'Heart Rate'  },
  temperature: { icon: Thermometer,    color: '#ff9f0a', label: 'Temperature' },
  gas:         { icon: Wind,           color: '#00f5ff', label: 'Gas Level'   },
  sos:         { icon: AlertTriangle,  color: '#ff375f', label: 'SOS'         },
  oxygen:      { icon: Activity,       color: '#30d158', label: 'Oxygen'      },
};

const severityConfig = {
  critical: { label: 'Critical', color: '#ff375f', bg: 'rgba(255,55,95,0.06)',  border: 'rgba(255,55,95,0.15)'  },
  warning:  { label: 'Warning',  color: '#ffd60a', bg: 'rgba(255,214,10,0.05)', border: 'rgba(255,214,10,0.15)' },
  info:     { label: 'Info',     color: '#00f5ff', bg: 'rgba(0,245,255,0.04)',  border: 'rgba(0,245,255,0.1)'   },
};

export default function AlertItem({ alert }: Props) {
  const tc = typeConfig[alert.type];
  const sc = severityConfig[alert.severity];
  const Icon = tc.icon;

  return (
    <div
      className="transition-all duration-200"
      style={{
        background: sc.bg,
        border: `1px solid ${sc.border}`,
        borderRadius: 18,
        padding: '14px 16px',
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 flex items-center justify-center rounded-2xl"
          style={{
            width: 38, height: 38,
            background: `${tc.color}15`,
            border: `1px solid ${tc.color}20`,
            marginTop: 1,
          }}
        >
          <Icon size={16} style={{ color: tc.color }} strokeWidth={2} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span style={{ fontSize: 14, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.015em' }}>
              {alert.workerName}
            </span>
            <span
              className={alert.severity === 'critical' ? 'animate-blink' : ''}
              style={{
                fontSize: 9, fontWeight: 700, letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '2px 7px', borderRadius: 99,
                background: `${sc.color}18`,
                color: sc.color,
                border: `1px solid ${sc.color}30`,
              }}
            >
              {sc.label}
            </span>
            {alert.resolved && (
              <span style={{
                fontSize: 9, fontWeight: 600, letterSpacing: '0.04em',
                textTransform: 'uppercase',
                padding: '2px 7px', borderRadius: 99,
                background: 'rgba(255,255,255,0.05)',
                color: '#48484a',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                Resolved
              </span>
            )}
          </div>
          <p style={{ fontSize: 13, color: '#86868b', lineHeight: 1.5, letterSpacing: '-0.01em' }}>
            {alert.message}
          </p>
          <p style={{ fontSize: 11, color: '#3a3a3c', marginTop: 6, fontWeight: 500 }}>
            {alert.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}
