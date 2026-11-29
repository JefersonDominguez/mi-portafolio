import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_NUMBER = '51944755979';
const WHATSAPP_MESSAGE = 'Hola Jeferson, vengo de tu portafolio';

const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp"
      className="group fixed right-4 bottom-[calc(5.75rem+max(0.75rem,env(safe-area-inset-bottom)))] z-40 flex h-14 w-14 items-center justify-center rounded-[22px] border border-[#25D366]/60 bg-gradient-to-br from-emerald-500/20 to-[#25D366]/25 shadow-[0_0_25px_rgba(37,211,102,0.55)] ring-1 ring-inset ring-white/25 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(37,211,102,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b] active:scale-95 motion-reduce:transform-none md:right-6 md:bottom-6"
    >
      <FaWhatsapp className="text-3xl text-white drop-shadow-[0_0_8px_rgba(74,222,128,0.95)]" />
      <span className="pointer-events-none absolute right-full mr-3 hidden rounded-lg border border-white/10 bg-[#07070b]/80 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 md:block">
        Escríbeme por WhatsApp
      </span>
    </a>
  );
}
