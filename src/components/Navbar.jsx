'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';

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
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#inicio');

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      const marker = window.scrollY + 96;
      let current = navLinks[0].path;

      for (const link of navLinks) {
        const section = document.getElementById(link.path.slice(1));
        if (section && section.offsetTop <= marker) current = link.path;
      }

      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const closeMenu = (path) => {
    setActive(path);
    setOpen(false);
  };

  return (
    <>
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b text-white transition-colors duration-200 ${
        scrolled || open
          ? 'border-white/10 bg-[#07070b]/80 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="#inicio"
          onClick={() => closeMenu('#inicio')}
          className={`group flex items-center gap-1.5 rounded-sm ${focusRing}`}
        >
          <span className="text-lg font-semibold tracking-tight">Jeferson</span>
          <span className="mt-1 h-2 w-2 rounded-full bg-[#8b5cf6] transition-transform duration-300 group-hover:scale-110" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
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

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-md text-white/80 transition-colors hover:text-white md:hidden ${focusRing}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </div>
    </header>

      {open ? (
        <nav className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col gap-2 bg-[#07070b] px-6 py-8 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => closeMenu(link.path)}
              className={`rounded-lg px-3 py-3 text-lg font-medium ${focusRing} ${
                active === link.path ? 'text-white' : 'text-white/75'
              }`}
            >
              {link.title}
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
