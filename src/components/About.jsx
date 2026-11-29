import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import DownloadCvButton from '@/components/DownloadCvButton';

const strengths = [
  'Interfaces claras, con jerarquía y detalle visual.',
  'Desarrollo full-stack, de la interfaz a la lógica del servidor.',
  'Productos pensados para resolver un problema concreto.',
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-24 w-full bg-[#07070b] px-6 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#111118]">
            <Image
              src="/img_portafolio.jpeg"
              alt="Jeferson Dominguez"
              fill
              sizes="(min-width: 768px) 380px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <SectionHeading eyebrow="01 — Perfil" title="Sobre mí" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#a1a1aa] md:text-lg">
            <p>
              Soy un desarrollador web apasionado por crear experiencias digitales atractivas y funcionales. Mi enfoque combina diseño estético con código limpio y eficiente.
            </p>
            <p>
              Con experiencia en la creación de aplicaciones web modernas, me especializo en transformar ideas en soluciones digitales que resuelven problemas reales.
            </p>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-[#d4d4d8] md:text-base">
            {strengths.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="#contacto"
              className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 px-7 py-3 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-white/30 hover:bg-white/5 md:text-base ${focusRing}`}
            >
              Contáctame
            </Link>
            <DownloadCvButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
