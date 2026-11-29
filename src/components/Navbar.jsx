'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import MobileDock from '@/components/MobileDock';

const navLinks = [
  { title: 'Inicio', path: '#inicio' },
  { title: 'Sobre mí', path: '#sobre-mi' },
  { title: 'Proyectos', path: '#proyectos' },
  { title: 'Habilidades', path: '#skills' },
  { title: 'Contacto', path: '#contacto' },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#inicio');

  useEffect(() => {
    let frame = 0;
    let settle = 0;

    const update = () => {
      setScrolled(window.scrollY > 8);
      const line = 120;
      let current = navLinks[0].path;

      for (const link of navLinks) {
        const section = document.getElementById(link.path.slice(1));
        if (section && section.getBoundingClientRect().top <= line) current = link.path;
      }

      setActive(current);
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
      window.clearTimeout(settle);
      settle = window.setTimeout(update, 400);
    };

    update();
    const boot = window.setTimeout(update, 150);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scrollend', update);
    window.addEventListener('hashchange', schedule);
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.clearTimeout(boot);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scrollend', update);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 hidden w-full border-b text-white transition-colors duration-200 md:block ${
          scrolled ? 'border-white/10 bg-[#07070b]/80 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
          <Link href="#inicio" className={`group flex items-center gap-1.5 rounded-sm ${focusRing}`}>
            <span className="text-lg font-semibold tracking-tight">Jeferson</span>
            <span className="mt-1 h-2 w-2 rounded-full bg-[#8b5cf6] transition-transform duration-300 group-hover:scale-110" />
          </Link>

          <div className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = active === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setActive(link.path)}
                  className={`group relative px-1 py-1 text-sm font-medium tracking-tight transition-colors ${focusRing} ${
                    isActive ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.title}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#8b5cf6] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </header>
      <MobileDock active={active} onNavigate={setActive} />
    </>
  );
}
