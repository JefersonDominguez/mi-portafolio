import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FaWhatsapp,
      href: 'https://wa.me/51944755979',
      label: 'WhatsApp',
    },
    {
      icon: FaFacebookF,
      href: 'https://www.facebook.com/share/1FutbroHSP/',
      label: 'Facebook',
    },
    {
      icon: FaGithub,
      href: 'https://github.com/JefersonDominguez',
      label: 'GitHub',
    },
    {
      icon: FaLinkedinIn,
      href: 'https://www.linkedin.com/in/jeferson-dominguez-flores-303151287',
      label: 'LinkedIn',
    },
  ];

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Habilidades', href: '#skills' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#07070b] px-5 py-14 text-white md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <a href="#inicio" className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight">
          Jeferson
          <span className="mt-1 h-2 w-2 rounded-full bg-[#8b5cf6]" />
        </a>
        <p className="mt-6 text-sm text-[#a1a1aa]">Encuéntrame también en</p>
        <div className="mt-4 flex gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#c4b5fd] transition-colors duration-300 hover:border-[#8b5cf6] hover:bg-[#8b5cf6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]"
              >
                <Icon className="text-base" />
              </a>
            );
          })}
        </div>
        <nav className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#a1a1aa]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="mt-8 w-full max-w-xl border-t border-white/10" />
        <p className="mt-6 text-xs text-[#71717a]">
          © {currentYear} Portfolio. Todos los derechos reservados. Diseñado por{' '}
          <span className="font-medium text-[#c4b5fd]">Jeferson Dominguez Flores</span>
        </p>
      </div>
    </footer>
  );
}
