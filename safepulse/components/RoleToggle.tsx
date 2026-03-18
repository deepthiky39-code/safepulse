'use client';
import { useAppStore } from '@/lib/store';
import type { UserRole } from '@/lib/mockData';

export default function RoleToggle() {
  const { role, setRole } = useAppStore();

  return (
    <div className="flex items-center gap-2 glass px-1.5 py-1.5 rounded-full">
      {(['worker', 'supervisor'] as UserRole[]).map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 capitalize
            ${role === r
              ? 'bg-[#00f5ff] text-[#050a14] shadow-[0_0_12px_rgba(0,245,255,0.5)]'
              : 'text-slate-400 hover:text-white'
            }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
