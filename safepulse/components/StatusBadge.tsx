'use client';
import type { WorkerStatus } from '@/lib/mockData';

interface Props {
  status: WorkerStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const config = {
  safe:     { label: 'Safe',     dot: '#30d158', text: 'text-[#30d158]', ring: 'rgba(48,209,88,0.2)',  bg: 'rgba(48,209,88,0.1)',  border: 'rgba(48,209,88,0.2)'  },
  warning:  { label: 'Warning',  dot: '#ffd60a', text: 'text-[#ffd60a]', ring: 'rgba(255,214,10,0.2)', bg: 'rgba(255,214,10,0.1)', border: 'rgba(255,214,10,0.2)' },
  critical: { label: 'Critical', dot: '#ff375f', text: 'text-[#ff375f]', ring: 'rgba(255,55,95,0.2)',  bg: 'rgba(255,55,95,0.1)',  border: 'rgba(255,55,95,0.25)' },
};

export default function StatusBadge({ status, size = 'md', showLabel = true }: Props) {
  const c = config[status];
  const dotSize = size === 'sm' ? 6 : size === 'lg' ? 9 : 7;
  const px = size === 'sm' ? 'px-2 py-0.5' : size === 'lg' ? 'px-3 py-1.5' : 'px-2.5 py-1';
  const fontSize = size === 'sm' ? '10px' : size === 'lg' ? '13px' : '11px';
  const fontWeight = 600;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${px} ${c.text}`}
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        fontSize,
        fontWeight,
        letterSpacing: '0.01em',
      }}
    >
      <span className="relative flex" style={{ width: dotSize, height: dotSize }}>
        {status === 'critical' && (
          <span
            className="absolute inset-0 rounded-full animate-blink"
            style={{ background: c.dot, opacity: 0.5 }}
          />
        )}
        <span
          className="relative rounded-full"
          style={{
            width: dotSize,
            height: dotSize,
            background: c.dot,
            boxShadow: `0 0 6px ${c.dot}`,
          }}
        />
      </span>
      {showLabel && c.label}
    </span>
  );
}
