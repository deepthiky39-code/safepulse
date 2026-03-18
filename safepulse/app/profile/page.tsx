'use client';
import { useRouter } from 'next/navigation';
import { User, Shield, Bell, Wifi, LogOut, ChevronRight, Activity, MapPin, Clock } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { workers } from '@/lib/mockData';
import { logOut } from '@/lib/firebaseAuth';
import { isFirebaseConfigured } from '@/lib/useFirebaseData';

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, role, logout } = useAppStore();
  const myWorker = workers[0];

  const handleLogout = async () => {
    if (isFirebaseConfigured) await logOut();
    logout();
    router.replace('/');
  };

  const initials = currentUser?.name?.split(' ').map((n) => n[0]).join('') ?? 'U';

  const menuItems = [
    { icon: Bell,     label: 'Notifications',       sub: 'All alerts enabled',           color: '#00f5ff' },
    { icon: Wifi,     label: 'Data Sync',            sub: 'Real-time · WebSocket ready',  color: '#30d158' },
    { icon: MapPin,   label: 'Location Sharing',     sub: 'GPS active',                   color: '#bf5af2' },
    { icon: Activity, label: 'Health Thresholds',    sub: 'Custom limits configured',     color: '#ff9f0a' },
    { icon: Clock,    label: 'Shift Schedule',       sub: 'Mon–Fri, 08:00–17:00',         color: '#ffd60a' },
    { icon: Shield,   label: 'Safety Certifications',sub: '3 active certifications',      color: '#30d158' },
  ];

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
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <User size={18} style={{ color: '#00f5ff' }} />
            <span style={{ fontSize: 17, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em' }}>Profile</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px', maxWidth: 520, margin: '0 auto' }} className="pb-nav space-y-4">
        {/* Profile hero */}
        <div
          className="animate-fade-up"
          style={{
            background: 'rgba(18,18,20,0.6)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 24,
            padding: '28px 20px',
            textAlign: 'center',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)',
            width: 200, height: 200, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            width: 80, height: 80, borderRadius: 26,
            background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(191,90,242,0.2))',
            border: '1px solid rgba(0,245,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, fontWeight: 700, color: '#00f5ff',
            margin: '0 auto 16px',
            boxShadow: '0 0 0 1px rgba(0,245,255,0.1), 0 16px 40px rgba(0,245,255,0.12)',
          }}>
            {initials}
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em' }}>
            {currentUser?.name ?? 'User'}
          </h2>
          <p style={{ fontSize: 14, color: '#48484a', marginTop: 4 }}>
            {currentUser?.email ?? 'user@safepulse.io'}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12 }}>
            <span style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
              padding: '5px 12px', borderRadius: 99,
              background: role === 'supervisor' ? 'rgba(191,90,242,0.12)' : 'rgba(0,245,255,0.1)',
              color: role === 'supervisor' ? '#bf5af2' : '#00f5ff',
              border: `1px solid ${role === 'supervisor' ? 'rgba(191,90,242,0.2)' : 'rgba(0,245,255,0.2)'}`,
            }}>
              {role}
            </span>
            <span style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
              padding: '5px 12px', borderRadius: 99,
              background: 'rgba(48,209,88,0.1)',
              color: '#30d158',
              border: '1px solid rgba(48,209,88,0.2)',
            }}>
              Active
            </span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }} className="animate-fade-up" >
          {[
            { label: 'Shifts',    value: '142',  color: '#00f5ff' },
            { label: 'Alerts',    value: '7',    color: '#ffd60a' },
            { label: 'Safe Days', value: '98%',  color: '#30d158' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 18, padding: '16px 12px', textAlign: 'center',
            }}>
              <p style={{ fontSize: 26, fontWeight: 700, color, letterSpacing: '-0.04em', lineHeight: 1 }}>{value}</p>
              <p style={{ fontSize: 11, color: '#48484a', marginTop: 4, fontWeight: 600 }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Vitals (worker only) */}
        {role === 'worker' && (
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20, padding: '16px',
          }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#48484a', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>
              Current Vitals
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Heart Rate',   value: `${myWorker.vitals.heartRate} bpm`,    color: '#ff375f' },
                { label: 'Temperature',  value: `${myWorker.vitals.temperature}°C`,    color: '#ff9f0a' },
                { label: 'Gas Level',    value: `${myWorker.vitals.gasLevel} ppm`,     color: '#00f5ff' },
                { label: 'Oxygen',       value: `${myWorker.vitals.oxygenLevel}%`,     color: '#30d158' },
              ].map(({ label, value, color }) => (
                <div key={label} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 14, padding: '12px',
                }}>
                  <p style={{ fontSize: 11, color: '#48484a', fontWeight: 500 }}>{label}</p>
                  <p style={{ fontSize: 17, fontWeight: 700, color, letterSpacing: '-0.02em', marginTop: 4 }}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20, overflow: 'hidden',
        }}>
          {menuItems.map(({ icon: Icon, label, sub, color }, i) => (
            <button
              key={i}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px',
                background: 'none', border: 'none', cursor: 'pointer',
                borderBottom: i < menuItems.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                transition: 'background 0.15s ease',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: `${color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={16} style={{ color }} strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 500, color: '#f5f5f7', letterSpacing: '-0.01em' }}>{label}</p>
                <p style={{ fontSize: 12, color: '#48484a', marginTop: 1 }}>{sub}</p>
              </div>
              <ChevronRight size={15} style={{ color: '#3a3a3c', flexShrink: 0 }} />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%', padding: '15px',
            background: 'rgba(255,55,95,0.08)',
            border: '1px solid rgba(255,55,95,0.18)',
            borderRadius: 18,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            color: '#ff375f', fontSize: 15, fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.2s ease',
            letterSpacing: '-0.01em',
          }}
        >
          <LogOut size={16} />
          Sign Out
        </button>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#2c2c2e', paddingBottom: 8 }}>
          SafePulse v2.0.0 · Build 2026.03
        </p>
      </div>
    </div>
  );
}
