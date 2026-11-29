'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Typewriter from 'typewriter-effect';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import DownloadCvButton from '@/components/DownloadCvButton';

const roles = [
  'Desarrollador Full-Stack',
  'Desarrollador Web',
  'Creador de Soluciones Software',
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

export default function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    update();
    setReady(true);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <section
      id="inicio"
      className="hero-drift scroll-mt-24 scroll-mb-28 flex min-h-screen w-full items-center bg-[#07070b] bg-[length:200%_200%] bg-gradient-to-br from-[#07070b] via-[#100818] to-[#1a1030] px-5 pt-16 pb-28 text-white md:scroll-mb-0 md:px-10 md:pt-28 md:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="hero-enter max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c4b5fd]">
            Disponible para proyectos
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-white via-slate-200 to-violet-400 bg-clip-text text-transparent md:bg-none md:bg-clip-border md:text-[#f4f4f5]">
              Hola, soy Jeferson
            </span>
          </h1>
          <div className="mt-3 min-h-[2.5em] text-3xl font-semibold leading-tight text-[#c4b5fd] md:text-4xl lg:text-5xl">
            {!ready || reduceMotion ? (
              <span>{roles[0]}</span>
            ) : (
              <Typewriter
                options={{
                  strings: roles,
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                }}
              />
            )}
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a1a1aa] md:text-lg">
            Desarrollador creativo enfocado en construir experiencias digitales excepcionales con soluciones innovadoras.
          </p>
          <div className="mt-8 flex flex-col gap-3 md:flex-row md:flex-wrap">
            <Link
              href="#proyectos"
              className={`inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#8b5cf6] px-7 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/10 transition-all duration-200 hover:bg-[#7c3aed] active:scale-95 md:min-h-11 md:w-auto md:text-base ${focusRing}`}
            >
              Ver proyectos
            </Link>
            <Link
              href="#contacto"
              className={`inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/15 px-7 py-3 text-sm font-medium text-[#f4f4f5] transition-all duration-200 hover:border-white/30 hover:bg-white/5 active:scale-95 md:min-h-11 md:w-auto md:text-base ${focusRing}`}
            >
              Contacto
            </Link>
            <DownloadCvButton />
          </div>
          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/JefersonDominguez"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#c4b5fd] transition-colors hover:border-white/25 hover:text-white ${focusRing}`}
            >
              <FiGithub className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/jeferson-dominguez-flores-303151287"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#c4b5fd] transition-colors hover:border-white/25 hover:text-white ${focusRing}`}
            >
              <FiLinkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="hero-enter hidden lg:block" style={{ animationDelay: '120ms' }}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#111118]">
            <Image
              src="/img_portafolio.jpeg"
              alt="Jeferson Dominguez"
              fill
              sizes="420px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
