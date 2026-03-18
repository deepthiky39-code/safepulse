'use client';
import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export default function SOSButton() {
  const [pressed, setPressed] = useState(false);
  const [sent,    setSent]    = useState(false);

  const handleSOS = () => {
    if (sent) return;
    setPressed(true);
    setTimeout(() => {
      setSent(true);
      setPressed(false);
      setTimeout(() => setSent(false), 4000);
    }, 700);
  };

  return (
    <div className="fixed z-40 flex flex-col items-center gap-2" style={{ bottom: 108, right: 20 }}>
      {sent && (
        <div
          className="animate-slide-up"
          style={{
            background: 'rgba(255,55,95,0.12)',
            border: '1px solid rgba(255,55,95,0.3)',
            borderRadius: 12,
            padding: '6px 12px',
            fontSize: 12, fontWeight: 700,
            color: '#ff375f',
            letterSpacing: '-0.01em',
            backdropFilter: 'blur(20px)',
          }}
        >
          SOS Sent
        </div>
      )}

      <button
        onPointerDown={handleSOS}
        aria-label="Emergency SOS"
        style={{
          width: 60, height: 60,
          borderRadius: '50%',
          background: sent
            ? 'linear-gradient(135deg, #ff375f, #ff1744)'
            : 'linear-gradient(135deg, #ff375f, #c0392b)',
          border: '2px solid rgba(255,255,255,0.15)',
          boxShadow: '0 0 0 8px rgba(255,55,95,0.12), 0 0 40px rgba(255,55,95,0.4), 0 8px 24px rgba(0,0,0,0.4)',
          transform: pressed ? 'scale(0.92)' : 'scale(1)',
          transition: 'transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        {/* Pulse rings */}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            animation: 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite',
            background: 'rgba(255,55,95,0.4)',
          }}
        />
        <span
          className="absolute inset-0 rounded-full"
          style={{
            animation: 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite',
            animationDelay: '0.7s',
            background: 'rgba(255,55,95,0.25)',
          }}
        />
        <AlertTriangle size={22} color="white" fill="white" strokeWidth={0} style={{ position: 'relative', zIndex: 1 }} />
      </button>

      <span style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', color: '#ff375f', textTransform: 'uppercase' }}>
        SOS
      </span>
    </div>
  );
}
