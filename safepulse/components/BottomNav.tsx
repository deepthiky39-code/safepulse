'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Bell, Map, User } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/alerts',    icon: Bell,            label: 'Alerts'    },
  { href: '/map',       icon: Map,             label: 'Map'       },
  { href: '/profile',   icon: User,            label: 'Profile'   },
];

export default function BottomNav() {
  const pathname   = usePathname();
  const alertCount = useAppStore((s) => s.alertCount);

  return (
    <nav style={{
      position: 'sticky',
      bottom: 0,
      zIndex: 50,
      padding: '0 12px 12px',
      background: 'linear-gradient(to top, rgba(0,0,0,0.95) 60%, transparent)',
    }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '8px',
          borderRadius: 26,
          background: 'rgba(18,18,20,0.96)',
          backdropFilter: 'saturate(180%) blur(40px)',
          WebkitBackdropFilter: 'saturate(180%) blur(40px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 -1px 0 rgba(255,255,255,0.05), 0 8px 32px rgba(0,0,0,0.6)',
        }}
      >
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                padding: '8px 20px',
                borderRadius: 18,
                background: active ? 'rgba(0,245,255,0.08)' : 'transparent',
                textDecoration: 'none',
                transition: 'background 0.2s ease',
                position: 'relative',
              }}
            >
              <div style={{ position: 'relative' }}>
                <Icon
                  size={22}
                  strokeWidth={active ? 2.2 : 1.8}
                  style={{
                    color: active ? '#00f5ff' : '#48484a',
                    filter: active ? 'drop-shadow(0 0 8px rgba(0,245,255,0.6))' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                />
                {label === 'Alerts' && alertCount > 0 && (
                  <span
                    className="animate-blink"
                    style={{
                      position: 'absolute', top: -6, right: -6,
                      width: 16, height: 16,
                      background: '#ff375f',
                      borderRadius: '50%',
                      fontSize: 9, fontWeight: 700, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 0 8px rgba(255,55,95,0.6)',
                      border: '1.5px solid #000',
                    }}
                  >
                    {alertCount}
                  </span>
                )}
              </div>
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: '0.01em',
                color: active ? '#00f5ff' : '#48484a',
                transition: 'color 0.2s ease',
              }}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
