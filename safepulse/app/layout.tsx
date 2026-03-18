import type { Metadata, Viewport } from 'next';
import './globals.css';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';

export const metadata: Metadata = {
  title: 'SafePulse — Worker Safety Monitor',
  description: 'Real-time worker safety monitoring with live health and environmental data',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SafePulse',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#050a14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-dark min-h-screen antialiased">
        <PWAInstallPrompt />
        <div style={{
          maxWidth: 480,
          margin: '0 auto',
          minHeight: '100vh',
          position: 'relative',
          background: '#000',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 80px rgba(0,0,0,0.8)',
        }}>
          {children}
        </div>
      </body>
    </html>
  );
}
