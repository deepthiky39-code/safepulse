'use client';
import { useState, useEffect } from 'react';
import { Download, X, Shield } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShow(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setShow(false);
    setDeferredPrompt(null);
  };

  if (!show) return null;

  return (
    <div className="fixed top-4 left-4 right-4 z-50 max-w-sm mx-auto animate-slide-up">
      <div className="glass-strong p-4 border border-[#00f5ff]/20 glow-cyan">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-[#00f5ff]/10">
            <Shield size={18} className="text-[#00f5ff]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Install SafePulse</p>
            <p className="text-xs text-slate-400 mt-0.5">Add to home screen for the best experience</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={install}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00f5ff] text-[#050a14] rounded-lg text-xs font-bold hover:shadow-[0_0_12px_rgba(0,245,255,0.5)] transition-all"
              >
                <Download size={12} /> Install
              </button>
              <button
                onClick={() => setShow(false)}
                className="px-3 py-1.5 glass text-slate-400 rounded-lg text-xs hover:text-white transition-colors"
              >
                Later
              </button>
            </div>
          </div>
          <button onClick={() => setShow(false)} className="text-slate-600 hover:text-white">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
