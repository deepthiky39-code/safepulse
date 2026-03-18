'use client';
import { useState } from 'react';
import { Map, Layers } from 'lucide-react';
import { workers } from '@/lib/mockData';
import MockMap from '@/components/MockMap';
import WorkerCard from '@/components/WorkerCard';
import StatusBadge from '@/components/StatusBadge';

export default function MapPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedWorker = selectedId ? workers.find((w) => w.id === selectedId) : null;

  const pinColor = (s: string) =>
    s === 'critical' ? '#ff375f' : s === 'warning' ? '#ffd60a' : '#30d158';

  return (
    <div className="bg-app">
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 30,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'saturate(180%) blur(30px)',
        WebkitBackdropFilter: 'saturate(180%) blur(30px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '14px 20px',
      }}>
        <div style={{ maxWidth: 520, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Map size={18} style={{ color: '#00f5ff' }} />
            <span style={{ fontSize: 17, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em' }}>Live Map</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#48484a', fontWeight: 500 }}>
            <Layers size={13} />
            {workers.length} workers
          </div>
        </div>
      </div>

      <div style={{ padding: '20px', maxWidth: 520, margin: '0 auto' }} className="pb-nav space-y-5">
        {/* Legend */}
        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { color: '#30d158', label: 'Safe'     },
            { color: '#ffd60a', label: 'Warning'  },
            { color: '#ff375f', label: 'Critical' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: color,
                boxShadow: `0 0 6px ${color}`,
              }} />
              <span style={{ fontSize: 12, color: '#48484a', fontWeight: 500 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="animate-fade-up">
          <MockMap
            selectedWorkerId={selectedId ?? undefined}
            onWorkerClick={(id) => setSelectedId(id === selectedId ? null : id)}
          />
        </div>

        {/* Selected worker */}
        {selectedWorker && (
          <div className="animate-slide-up">
            <p style={{ fontSize: 11, fontWeight: 700, color: '#48484a', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
              Selected Worker
            </p>
            <WorkerCard worker={selectedWorker} onClick={() => setSelectedId(null)} />
          </div>
        )}

        {/* Worker list */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#48484a', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 12 }}>
            All Workers
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {workers.map((w) => {
              const active = selectedId === w.id;
              const color  = pinColor(w.status);
              return (
                <button
                  key={w.id}
                  onClick={() => setSelectedId(w.id === selectedId ? null : w.id)}
                  style={{
                    width: '100%', textAlign: 'left',
                    background: active ? `${color}08` : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${active ? `${color}25` : 'rgba(255,255,255,0.07)'}`,
                    borderRadius: 16, padding: '12px 14px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 12,
                      background: `${color}15`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700, color,
                    }}>
                      {w.avatar}
                    </div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.015em' }}>{w.name}</p>
                      <p style={{ fontSize: 11, color: '#48484a', marginTop: 1 }}>{w.location.label}</p>
                    </div>
                  </div>
                  <StatusBadge status={w.status} size="sm" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
