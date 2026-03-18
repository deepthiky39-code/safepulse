'use client';
import { useEffect, useState, useRef } from 'react';
import { Heart, Thermometer, Wind } from 'lucide-react';

interface Props {
  type: 'heartRate' | 'temperature' | 'gas';
  value: number;
  loading?: boolean;
}

const config = {
  heartRate:   { label: 'Heart Rate', unit: 'BPM', icon: Heart,       color: '#ff375f', bg: 'rgba(255,55,95,0.08)',  thresholds: { warning: 100, critical: 120 }, inverted: false },
  temperature: { label: 'Body Temp',  unit: '°C',  icon: Thermometer, color: '#ff9f0a', bg: 'rgba(255,159,10,0.08)', thresholds: { warning: 37.5, critical: 38.5 }, inverted: false },
  gas:         { label: 'Gas Level',  unit: 'ppm', icon: Wind,        color: '#00f5ff', bg: 'rgba(0,245,255,0.08)',  thresholds: { warning: 25, critical: 50 }, inverted: false },
};

function getStatus(type: Props['type'], value: number) {
  const { thresholds, inverted } = config[type];
  if (inverted) {
    if (value <= thresholds.critical) return 'critical';
    if (value <= thresholds.warning)  return 'warning';
    return 'safe';
  }
  if (value >= thresholds.critical) return 'critical';
  if (value >= thresholds.warning)  return 'warning';
  return 'safe';
}

const statusColor = { safe: '#30d158', warning: '#ffd60a', critical: '#ff375f' };

// Tiny sparkline bars
function Sparkline({ color }: { color: string }) {
  const bars = useRef(Array.from({ length: 14 }, () => 30 + Math.random() * 70));
  return (
    <div className="flex items-end gap-[2px]" style={{ height: 24 }}>
      {bars.current.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-[2px]"
          style={{
            height: `${h}%`,
            background: color,
            opacity: 0.15 + (i / bars.current.length) * 0.55,
          }}
        />
      ))}
    </div>
  );
}

export default function VitalCard({ type, value, loading = false }: Props) {
  const c      = config[type];
  const Icon   = c.icon;
  const [display, setDisplay] = useState(value);
  const [tick,    setTick]    = useState(0);
  const status = getStatus(type, display);
  const sColor = statusColor[status];

  useEffect(() => {
    const id = setInterval(() => {
      setDisplay((v) => {
        const delta = (Math.random() - 0.5) * (type === 'heartRate' ? 3 : type === 'temperature' ? 0.1 : type === 'gas' ? 1.5 : 0.3);
        return parseFloat((v + delta).toFixed(type === 'temperature' ? 1 : 0));
      });
      setTick((t) => t + 1);
    }, 2200);
    return () => clearInterval(id);
  }, [type]);

  if (loading) return <div className="skeleton" style={{ height: 140 }} />;

  return (
    <div
      className="relative overflow-hidden transition-all duration-300"
      style={{
        background: c.bg,
        border: `1px solid ${c.color}18`,
        borderRadius: 20,
        padding: '16px',
        boxShadow: status === 'critical'
          ? `0 0 0 1px ${sColor}30, 0 8px 24px ${sColor}15`
          : '0 1px 0 rgba(255,255,255,0.04)',
      }}
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className={type === 'heartRate' && status !== 'safe' ? 'animate-heartbeat' : ''}
            style={{
              width: 32, height: 32,
              borderRadius: 10,
              background: `${c.color}18`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icon size={15} style={{ color: c.color }} strokeWidth={2.2} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 500, color: '#86868b', letterSpacing: '-0.01em' }}>
            {c.label}
          </span>
        </div>

        {status !== 'safe' && (
          <span
            className={status === 'critical' ? 'animate-blink' : ''}
            style={{
              fontSize: 9, fontWeight: 700, letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '3px 7px', borderRadius: 99,
              background: `${sColor}18`,
              color: sColor,
              border: `1px solid ${sColor}30`,
            }}
          >
            {status}
          </span>
        )}
      </div>

      {/* Value */}
      <div className="flex items-baseline gap-1 mb-3" key={tick}>
        <span
          className="animate-number tabular-nums"
          style={{
            fontSize: 32, fontWeight: 700,
            letterSpacing: '-0.04em', lineHeight: 1,
            color: status === 'safe' ? '#f5f5f7' : sColor,
          }}
        >
          {display}
        </span>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#48484a', letterSpacing: '-0.01em' }}>
          {c.unit}
        </span>
      </div>

      {/* Sparkline */}
      <Sparkline color={status === 'safe' ? c.color : sColor} />
    </div>
  );
}
