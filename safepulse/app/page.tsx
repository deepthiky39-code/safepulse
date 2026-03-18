'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Eye, EyeOff, Zap } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { signIn, signUp, getUserRole } from '@/lib/firebaseAuth';
import { isFirebaseConfigured } from '@/lib/useFirebaseData';
import type { UserRole } from '@/lib/mockData';

export default function AuthPage() {
  const router = useRouter();
  const login  = useAppStore((s) => s.login);
  const [mode,     setMode]     = useState<'login' | 'signup'>('login');
  const [role,     setRole]     = useState<UserRole>('worker');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [form,     setForm]     = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isFirebaseConfigured) {
        if (mode === 'signup') {
          await signUp(form.name || 'User', form.email, form.password, role);
          login(form.name || 'User', form.email, role);
        } else {
          const user     = await signIn(form.email, form.password);
          const userRole = await getUserRole(user.uid);
          login(user.displayName || 'User', user.email || '', userRole);
        }
      } else {
        // Demo mode — no validation needed, just log in
        await new Promise((r) => setTimeout(r, 800));
        login(form.name || 'Demo User', form.email || 'demo@safepulse.io', role);
      }
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Authentication failed';
      setError(msg.replace('Firebase: ', '').replace(/\(auth\/.*\)/, '').trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-app min-h-screen flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute" style={{
        top: '-15%', left: '-10%', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)',
        animation: 'float 6s ease-in-out infinite',
      }} />
      <div className="pointer-events-none absolute" style={{
        bottom: '-20%', right: '-10%', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(191,90,242,0.07) 0%, transparent 70%)',
        animation: 'float 8s ease-in-out infinite', animationDelay: '2s',
      }} />

      <div className="w-full max-w-sm animate-fade-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-5">
            <div style={{
              width: 72, height: 72, borderRadius: 22,
              background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,90,242,0.15))',
              border: '1px solid rgba(0,245,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 0 1px rgba(0,245,255,0.1), 0 20px 60px rgba(0,245,255,0.15)',
            }}>
              <Shield size={30} style={{ color: '#00f5ff', filter: 'drop-shadow(0 0 10px rgba(0,245,255,0.8))' }} />
            </div>
            <div style={{
              position: 'absolute', top: -4, right: -4,
              width: 22, height: 22, borderRadius: '50%',
              background: 'linear-gradient(135deg, #30d158, #00c44f)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 12px rgba(48,209,88,0.6)', border: '2px solid #000',
            }}>
              <Zap size={11} color="#000" fill="#000" />
            </div>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.03em', lineHeight: 1 }}>
            SafePulse
          </h1>
          <p style={{ fontSize: 12, color: '#48484a', marginTop: 6, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>
            Worker Safety Monitor
          </p>
          {!isFirebaseConfigured && (
            <span style={{
              marginTop: 8, fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
              padding: '3px 10px', borderRadius: 99,
              background: 'rgba(255,214,10,0.1)', color: '#ffd60a',
              border: '1px solid rgba(255,214,10,0.2)',
            }}>
              DEMO MODE
            </span>
          )}
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(18,18,20,0.8)',
          backdropFilter: 'saturate(180%) blur(40px)',
          WebkitBackdropFilter: 'saturate(180%) blur(40px)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 28, padding: '28px 24px',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.06) inset',
        }}>
          {/* Mode toggle */}
          <div style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 14, padding: 4, marginBottom: 24,
          }}>
            {(['login', 'signup'] as const).map((m) => (
              <button key={m} onClick={() => { setMode(m); setError(''); }} style={{
                flex: 1, padding: '9px 0', borderRadius: 10,
                fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em',
                transition: 'all 0.2s ease',
                background: mode === m ? '#00f5ff' : 'transparent',
                color: mode === m ? '#000' : '#48484a',
                boxShadow: mode === m ? '0 0 20px rgba(0,245,255,0.35)' : 'none',
                border: 'none', cursor: 'pointer',
              }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Role selector */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#48484a', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
              Select Role
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {([
                { value: 'worker',     label: 'Worker',     emoji: '👷', desc: 'Field personnel' },
                { value: 'supervisor', label: 'Supervisor', emoji: '🧑‍💼', desc: 'Team oversight'  },
              ] as const).map(({ value, label, emoji, desc }) => (
                <button key={value} onClick={() => setRole(value)} style={{
                  padding: '12px 14px', borderRadius: 14,
                  border: `1px solid ${role === value ? 'rgba(0,245,255,0.35)' : 'rgba(255,255,255,0.07)'}`,
                  background: role === value ? 'rgba(0,245,255,0.08)' : 'rgba(255,255,255,0.03)',
                  cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease',
                  boxShadow: role === value ? '0 0 20px rgba(0,245,255,0.1)' : 'none',
                }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: role === value ? '#00f5ff' : '#f5f5f7', letterSpacing: '-0.01em' }}>{label}</div>
                  <div style={{ fontSize: 11, color: '#48484a', marginTop: 2 }}>{desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {mode === 'signup' && (
              <div>
                <label style={labelStyle}>Full Name</label>
                <input type="text" placeholder="Alex Johnson" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
              </div>
            )}
            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" placeholder="you@safepulse.io" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  style={{ ...inputStyle, paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#48484a',
                  display: 'flex', alignItems: 'center',
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                padding: '10px 14px', borderRadius: 12,
                background: 'rgba(255,55,95,0.1)', border: '1px solid rgba(255,55,95,0.25)',
                fontSize: 13, color: '#ff375f', letterSpacing: '-0.01em',
              }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              marginTop: 4, padding: '15px', borderRadius: 14, border: 'none',
              background: loading ? 'rgba(0,245,255,0.5)' : 'linear-gradient(135deg, #00f5ff, #00c8e8)',
              color: '#000', fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em',
              cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s ease',
              boxShadow: loading ? 'none' : '0 0 30px rgba(0,245,255,0.4), 0 4px 16px rgba(0,0,0,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {loading ? (
                <>
                  <span style={{
                    width: 16, height: 16,
                    border: '2px solid rgba(0,0,0,0.2)', borderTopColor: '#000',
                    borderRadius: '50%', animation: 'spin-slow 0.7s linear infinite', display: 'inline-block',
                  }} />
                  Authenticating...
                </>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: '#48484a', marginTop: 18 }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
              style={{ background: 'none', border: 'none', color: '#00f5ff', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#2c2c2e', marginTop: 24, letterSpacing: '0.02em' }}>
          {isFirebaseConfigured ? 'Connected to Firebase' : 'Add Firebase credentials to .env.local to go live'}
        </p>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: 11, fontWeight: 600, color: '#48484a',
  letterSpacing: '0.04em', textTransform: 'uppercase',
  display: 'block', marginBottom: 8,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 12, padding: '13px 14px',
  fontSize: 15, color: '#f5f5f7', outline: 'none',
  letterSpacing: '-0.01em', transition: 'border-color 0.2s ease',
};
