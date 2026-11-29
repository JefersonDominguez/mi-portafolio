'use client';

import Link from 'next/link';
import { FolderKanban, House, Mail, User } from 'lucide-react';
import DownloadCvButton from '@/components/DownloadCvButton';

const items = [
  { title: 'Inicio', path: '#inicio', icon: House },
  { title: 'Proyectos', path: '#proyectos', icon: FolderKanban },
  { title: 'Sobre mí', path: '#sobre-mi', icon: User },
  { title: 'Contacto', path: '#contacto', icon: Mail },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

export default function MobileDock({ active, onNavigate }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <nav
        aria-label="Secciones"
        className="mobile-dock pointer-events-auto flex items-stretch gap-1 rounded-3xl border border-violet-500/25 bg-[#07070b]/80 px-2 py-2 shadow-[0_0_24px_rgba(139,92,246,0.18)] backdrop-blur-md"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => onNavigate(item.path)}
              aria-current={isActive ? 'true' : undefined}
              className={`flex min-h-11 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-medium leading-none transition-all duration-200 active:scale-95 ${focusRing} ${
                isActive ? 'bg-violet-500/15 text-white' : 'text-white/55'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              <span>{item.title}</span>
              <span
                className={`h-1 w-1 rounded-full ${
                  isActive ? 'bg-[#8b5cf6] shadow-[0_0_8px_#8b5cf6]' : 'bg-transparent'
                }`}
              />
            </Link>
          );
        })}
        <DownloadCvButton variant="dock" />
      </nav>
    </div>
  );
}
