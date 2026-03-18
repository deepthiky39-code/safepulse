'use client';
import { useState, useEffect } from 'react';
import { Shield, Bell, Wifi, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { workers, heartRateHistory, gasHistory } from '@/lib/mockData';
import VitalCard from '@/components/VitalCard';
import StatusBadge from '@/components/StatusBadge';
import WorkerCard from '@/components/WorkerCard';
import VitalsChart from '@/components/VitalsChart';
import MockMap from '@/components/MockMap';
import AIAssistant from '@/components/AIAssistant';
import Link from 'next/link';

export default function DashboardPage() {
  const { role, currentUser, alertCount } = useAppStore();
  const [loading, setLoading] = useState(true);
  const myWorker = workers[0];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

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
            <Shield size={18} style={{ color: '#00f5ff', filter: 'drop-shadow(0 0 6px rgba(0,245,255,0.7))' }} />
            <span style={{ fontSize: 17, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em' }}>SafePulse</span>
            <span style={{
              display: 'flex', alignItems: 'center', gap: 4,
              fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
              color: '#30d158', background: 'rgba(48,209,88,0.1)',
              border: '1px solid rgba(48,209,88,0.2)',
              padding: '3px 8px', borderRadius: 99,
            }}>
              <Wifi size={8} /> LIVE
            </span>
          </div>
          <Link href="/alerts" style={{ position: 'relative', display: 'flex' }}>
            <Bell size={20} style={{ color: '#48484a' }} />
            {alertCount > 0 && (
              <span className="animate-blink" style={{
                position: 'absolute', top: -4, right: -4,
                width: 16, height: 16,
                background: '#ff375f',
                borderRadius: '50%',
                fontSize: 9, fontWeight: 700, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 8px rgba(255,55,95,0.6)',
                border: '1.5px solid #000',
              }}>
                {alertCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <div style={{ padding: '20px', maxWidth: 520, margin: '0 auto' }} className="pb-nav space-y-5">
        {/* Greeting */}
        <div className="animate-fade-up">
          <p style={{ fontSize: 13, color: '#48484a', fontWeight: 500 }}>Good morning,</p>
          <h2 style={{ fontSize: 26, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 2 }}>
            {currentUser?.name ?? 'User'}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <span style={{ fontSize: 13, color: '#48484a' }}>
              {role === 'worker' ? 'Worker Dashboard' : 'Supervisor Dashboard'}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.05em',
              textTransform: 'uppercase',
              padding: '3px 8px', borderRadius: 99,
              background: role === 'supervisor' ? 'rgba(191,90,242,0.12)' : 'rgba(0,245,255,0.1)',
              color: role === 'supervisor' ? '#bf5af2' : '#00f5ff',
              border: `1px solid ${role === 'supervisor' ? 'rgba(191,90,242,0.2)' : 'rgba(0,245,255,0.2)'}`,
            }}>
              {role}
            </span>
          </div>
        </div>

        {role === 'worker'
          ? <WorkerDashboard loading={loading} worker={myWorker} />
          : <SupervisorDashboard loading={loading} />
        }
      </div>

      <AIAssistant />
    </div>
  );
}

function InlineSOSButton() {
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
    <button
      onPointerDown={handleSOS}
      aria-label="Emergency SOS"
      style={{
        width: '100%',
        padding: '16px',
        borderRadius: 20,
        border: `1px solid ${sent ? 'rgba(255,55,95,0.5)' : 'rgba(255,55,95,0.3)'}`,
        background: sent
          ? 'rgba(255,55,95,0.2)'
          : pressed
          ? 'rgba(255,55,95,0.18)'
          : 'rgba(255,55,95,0.1)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
        transform: pressed ? 'scale(0.98)' : 'scale(1)',
        transition: 'all 0.15s cubic-bezier(0.34,1.56,0.64,1)',
        boxShadow: '0 0 0 1px rgba(255,55,95,0.1), 0 8px 24px rgba(255,55,95,0.15)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Pulse ring behind */}
      {!sent && (
        <span style={{
          position: 'absolute', inset: 0,
          background: 'rgba(255,55,95,0.06)',
          animation: 'pulse-ring 2.5s ease-out infinite',
          borderRadius: 20,
        }} />
      )}
      {/* Icon circle */}
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        background: 'linear-gradient(135deg, #ff375f, #c0392b)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 20px rgba(255,55,95,0.5)',
        flexShrink: 0,
        position: 'relative', zIndex: 1,
      }}>
        <span style={{ fontSize: 20 }}>🚨</span>
      </div>
      <div style={{ textAlign: 'left', position: 'relative', zIndex: 1 }}>
        <p style={{ fontSize: 16, fontWeight: 700, color: sent ? '#ff375f' : '#f5f5f7', letterSpacing: '-0.02em' }}>
          {sent ? 'SOS Alert Sent!' : 'Emergency SOS'}
        </p>
        <p style={{ fontSize: 12, color: '#86868b', marginTop: 2 }}>
          {sent ? 'Supervisor & team notified' : 'Tap to alert supervisor immediately'}
        </p>
      </div>
    </button>
  );
}

function SectionHeader({ title, href }: { title: string; href?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
      <p style={{ fontSize: 11, fontWeight: 700, color: '#48484a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {title}
      </p>
      {href && (
        <Link href={href} style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 13, color: '#00f5ff', fontWeight: 500, textDecoration: 'none' }}>
          View all <ChevronRight size={13} />
        </Link>
      )}
    </div>
  );
}

function WorkerDashboard({ loading, worker }: { loading: boolean; worker: typeof workers[0] }) {
  return (
    <div className="space-y-5">
      {/* Status banner */}
      <div
        className="animate-fade-up"
        style={{
          background: worker.status === 'safe'
            ? 'rgba(48,209,88,0.07)'
            : worker.status === 'warning'
            ? 'rgba(255,214,10,0.07)'
            : 'rgba(255,55,95,0.08)',
          border: `1px solid ${worker.status === 'safe' ? 'rgba(48,209,88,0.18)' : worker.status === 'warning' ? 'rgba(255,214,10,0.18)' : 'rgba(255,55,95,0.22)'}`,
          borderRadius: 20,
          padding: '16px 18px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          animationDelay: '0.05s',
        }}
      >
        <div>
          <p style={{ fontSize: 11, color: '#48484a', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 6 }}>
            Current Status
          </p>
          <StatusBadge status={worker.status} size="lg" />
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 11, color: '#48484a', fontWeight: 500 }}>Zone</p>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.015em', marginTop: 2 }}>
            {worker.zone.split(' - ')[0]}
          </p>
          <p style={{ fontSize: 11, color: '#3a3a3c', marginTop: 2 }}>{worker.zone.split(' - ')[1]}</p>
        </div>
      </div>

      {/* SOS Button — inline */}
      <div className="animate-fade-up" style={{ animationDelay: '0.08s' }}>
        <InlineSOSButton />
      </div>

      {/* Vitals — 3 cards in one row */}
      <div>
        <SectionHeader title="Live Vitals" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['heartRate', 'temperature', 'gas'] as const).map((type, i) => (
            <div key={type} className="animate-fade-up" style={{ animationDelay: `${0.1 + i * 0.06}s` }}>
              <VitalCard
                type={type}
                value={type === 'gas' ? worker.vitals.gasLevel : worker.vitals[type]}
                loading={loading}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      {!loading && (
        <div className="space-y-3 animate-fade-up" style={{ animationDelay: '0.35s' }}>
          <SectionHeader title="Vitals History" />
          <VitalsChart data={heartRateHistory} color="#ff375f" label="Heart Rate (BPM)" />
          <VitalsChart data={gasHistory}       color="#00f5ff" label="Gas Level (ppm)"  />
        </div>
      )}

      {/* Map */}
      <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
        <SectionHeader title="My Location" href="/map" />
        <MockMap selectedWorkerId="w1" />
      </div>
    </div>
  );
}

function SupervisorDashboard({ loading }: { loading: boolean }) {
  const criticalCount = workers.filter((w) => w.status === 'critical').length;
  const warningCount  = workers.filter((w) => w.status === 'warning').length;
  const safeCount     = workers.filter((w) => w.status === 'safe').length;

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { label: 'Safe',     count: safeCount,     color: '#30d158', bg: 'rgba(48,209,88,0.08)',  border: 'rgba(48,209,88,0.15)'  },
          { label: 'Warning',  count: warningCount,  color: '#ffd60a', bg: 'rgba(255,214,10,0.08)', border: 'rgba(255,214,10,0.15)' },
          { label: 'Critical', count: criticalCount, color: '#ff375f', bg: 'rgba(255,55,95,0.08)',  border: 'rgba(255,55,95,0.18)'  },
        ].map(({ label, count, color, bg, border }, i) => (
          <div
            key={label}
            className="animate-fade-up"
            style={{
              background: bg, border: `1px solid ${border}`,
              borderRadius: 18, padding: '16px 12px', textAlign: 'center',
              animationDelay: `${i * 0.06}s`,
            }}
          >
            <p style={{ fontSize: 30, fontWeight: 700, color, letterSpacing: '-0.04em', lineHeight: 1 }}>
              {count}
            </p>
            <p style={{ fontSize: 11, color: '#48484a', marginTop: 4, fontWeight: 600, letterSpacing: '0.02em' }}>
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Map */}
      <div className="animate-fade-up" style={{ animationDelay: '0.15s' }}>
        <SectionHeader title="Live Map" href="/map" />
        <MockMap />
      </div>

      {/* Workers */}
      <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
        <SectionHeader title={`Workers (${workers.length})`} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 120 }} />
              ))
            : workers
                .sort((a, b) => {
                  const o = { critical: 0, warning: 1, safe: 2 };
                  return o[a.status] - o[b.status];
                })
                .map((w, i) => (
                  <div key={w.id} className="animate-fade-up" style={{ animationDelay: `${0.25 + i * 0.05}s` }}>
                    <WorkerCard worker={w} />
                  </div>
                ))
          }
        </div>
      </div>
    </div>
  );
}
