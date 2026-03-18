'use client';
import { useState } from 'react';
import { Bell, CheckCircle } from 'lucide-react';
import { alerts } from '@/lib/mockData';
import AlertItem from '@/components/AlertItem';

type FilterType = 'all' | 'critical' | 'warning' | 'info';

const filterColors: Record<FilterType, { active: string; bg: string; shadow: string }> = {
  all:      { active: '#f5f5f7', bg: 'rgba(255,255,255,0.1)',  shadow: 'none' },
  critical: { active: '#ff375f', bg: 'rgba(255,55,95,0.15)',   shadow: '0 0 16px rgba(255,55,95,0.3)' },
  warning:  { active: '#ffd60a', bg: 'rgba(255,214,10,0.15)',  shadow: '0 0 16px rgba(255,214,10,0.2)' },
  info:     { active: '#00f5ff', bg: 'rgba(0,245,255,0.12)',   shadow: '0 0 16px rgba(0,245,255,0.2)' },
};

export default function AlertsPage() {
  const [filter,       setFilter]       = useState<FilterType>('all');
  const [showResolved, setShowResolved] = useState(false);

  const filtered = alerts.filter((a) => {
    if (!showResolved && a.resolved) return false;
    if (filter === 'all') return true;
    return a.severity === filter;
  });

  const criticalCount = alerts.filter((a) => a.severity === 'critical' && !a.resolved).length;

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
            <Bell size={18} style={{ color: '#00f5ff' }} />
            <span style={{ fontSize: 17, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em' }}>Alerts</span>
            {criticalCount > 0 && (
              <span className="animate-blink" style={{
                fontSize: 11, fontWeight: 700,
                background: '#ff375f', color: '#fff',
                padding: '3px 9px', borderRadius: 99,
                boxShadow: '0 0 12px rgba(255,55,95,0.5)',
              }}>
                {criticalCount} Critical
              </span>
            )}
          </div>
          <button
            onClick={() => setShowResolved(!showResolved)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 12, fontWeight: 600,
              padding: '7px 12px', borderRadius: 99,
              border: `1px solid ${showResolved ? 'rgba(48,209,88,0.3)' : 'rgba(255,255,255,0.08)'}`,
              background: showResolved ? 'rgba(48,209,88,0.1)' : 'transparent',
              color: showResolved ? '#30d158' : '#48484a',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
          >
            <CheckCircle size={13} />
            Resolved
          </button>
        </div>
      </div>

      <div style={{ padding: '20px', maxWidth: 520, margin: '0 auto' }} className="pb-nav">
        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 20 }}>
          {(['all', 'critical', 'warning', 'info'] as FilterType[]).map((f) => {
            const count  = f === 'all' ? alerts.length : alerts.filter((a) => a.severity === f).length;
            const active = filter === f;
            const fc     = filterColors[f];
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  flexShrink: 0,
                  padding: '8px 16px', borderRadius: 99,
                  fontSize: 13, fontWeight: 600,
                  letterSpacing: '-0.01em',
                  border: `1px solid ${active ? 'transparent' : 'rgba(255,255,255,0.08)'}`,
                  background: active ? fc.bg : 'rgba(255,255,255,0.04)',
                  color: active ? fc.active : '#48484a',
                  boxShadow: active ? fc.shadow : 'none',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                  textTransform: 'capitalize',
                }}
              >
                {f} <span style={{ opacity: 0.6 }}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Alert list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 ? (
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 20, padding: '48px 24px', textAlign: 'center',
            }}>
              <Bell size={32} style={{ color: '#2c2c2e', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 15, color: '#48484a', fontWeight: 500 }}>No alerts to show</p>
            </div>
          ) : (
            filtered.map((alert, i) => (
              <div key={alert.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
                <AlertItem alert={alert} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
