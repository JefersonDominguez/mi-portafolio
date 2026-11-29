import Image from 'next/image';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

const projectsList = [
  {
    id: 1,
    title: 'Guía para padres primerizos',
    description: 'Plataforma interactiva de guía personal, con visualización de datos y seguimiento de la vida del bebé.',
    tags: ['React', 'Tailwind CSS', 'Firebase', 'Express', 'Node.js', 'Supabase', 'Github Pages'],
    image: '/pagina1.png',
    githubUrl: 'https://github.com/JefersonDominguez/padres_primerizos.git',
    demoUrl: 'https://maikzs.github.io/primerizos/',
  },
  {
    id: 2,
    title: 'Impulsadora de marca',
    description: 'Plataforma de impulso digital con servicio de correos electrónicos y APIs.',
    tags: ['React', 'Node.js', 'Tailwind CSS', 'Laravel'],
    image: '/pagina2.png',
    githubUrl: 'https://github.com/JefersonDominguez/Digimedia.git',
    demoUrl: 'https://digimedia-marketing.com',
  },
  {
    id: 3,
    title: 'Neon Led Store',
    description: 'Tienda dedicada a diseños personalizados de luces LED que transforman cualquier espacio.',
    tags: ['React', 'Node.js', 'Tailwind CSS', 'Laravel', 'Prisma'],
    image: '/pagina3.png',
    githubUrl: 'https://github.com/JefersonDominguez/NLS.git',
    demoUrl: 'https://ledneonpublicidad.com',
  },
  {
    id: 4,
    title: 'Gimnasio',
    description: 'Plataforma con carrito de compras, panel de administración, CRUD y sistema de login.',
    tags: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
    image: '/pagina4.png',
    githubUrl: 'https://github.com/JefersonDominguez/GYM.git',
    demoUrl: 'https://github.com/JefersonDominguez/GYM.git',
  },
  {
    id: 5,
    title: 'Restaurante',
    description: 'Sitio de restaurante con reserva de mesa, contacto con meseros e información de ofertas.',
    tags: ['HTML', 'JavaScript', 'CSS', 'Bootstrap', 'Express'],
    image: '/pagina5.png',
    githubUrl: 'https://github.com/JefersonDominguez/restaurante.git',
    demoUrl: 'https://jefersondominguez.github.io/restaurante/',
  },
  {
    id: 6,
    title: 'Página educativa',
    description: 'Sitio para conectar compañías, instituciones educativas y profesionales con formación de alto nivel.',
    tags: ['React', 'JavaScript', 'CSS', 'Tailwind CSS', 'Express', 'Cpanel', 'Cloudflare'],
    image: '/pagina6.png',
    githubUrl: 'https://github.com/JefersonDominguez/Lernymart_calidad.git',
    demoUrl: 'https://lernymart.com/about',
  },
  {
    id: 7,
    title: 'Tienda WIP',
    description: 'Tienda de productos tecnológicos con filtros, carrito, pasarela de pagos e información de ofertas.',
    tags: ['React', 'JavaScript', 'CSS', 'Tailwind CSS', 'Laravel', 'Node.js'],
    image: '/pagina7.png',
    githubUrl: 'https://github.com/JefersonDominguez/Frontwip.git',
    demoUrl: 'https://github.com/JefersonDominguez/Frontwip.git',
  },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111118]';

function ProjectLinks({ project }) {
  const links = [
    project.githubUrl
      ? { href: project.githubUrl, label: 'Código', icon: FiGithub }
      : null,
    project.demoUrl
      ? { href: project.demoUrl, label: 'Demo', icon: FiExternalLink }
      : null,
  ].filter(Boolean);

  if (links.length === 0) return null;

  return (
    <div
      className={
        links.length > 1
          ? 'grid grid-cols-2 gap-3 pt-2 md:flex md:flex-wrap md:items-center'
          : 'pt-2'
      }
    >
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm text-[#c4b5fd] transition-all duration-200 hover:border-white/25 hover:text-white active:scale-95 ${links.length === 1 ? 'md:w-auto' : ''} ${focusRing}`}
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </a>
        );
      })}
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl border border-violet-500/20 bg-[#111118] shadow-lg shadow-black/40 transition-colors duration-300 hover:border-violet-500/40 md:border-white/10 md:shadow-none md:hover:border-white/20 ${
        featured ? 'grid lg:grid-cols-2' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden bg-black/40 ${featured ? 'h-44 md:h-auto md:min-h-64 lg:min-h-[28rem]' : 'h-44 md:h-52'}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={featured ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-4 p-5 md:p-8">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#c4b5fd]"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-semibold leading-snug text-white transition-colors group-hover:text-[#c4b5fd] md:text-2xl">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#a1a1aa] md:text-base">{project.description}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function mapDynamicProject(project) {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    tags: Array.isArray(project.technologies) ? project.technologies : [],
    image: project.image_url,
    githubUrl: project.code_url || '',
    demoUrl: project.demo_url || '',
  };
}

export default function Projects({ dynamicProjects = [] }) {
  const projects = [...dynamicProjects.map(mapDynamicProject), ...projectsList];
  const [featured, ...rest] = projects;

  return (
    <section id="proyectos" className="scroll-mt-24 scroll-mb-28 w-full bg-[#07070b] px-5 py-16 text-white md:scroll-mb-0 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="02 — Trabajo"
            title="Proyectos"
            description="Una selección de trabajos recientes que muestran cómo diseño y construyo productos web."
          />
        </Reveal>

        <div className="mt-10 space-y-5 md:mt-12 md:space-y-8">
          <Reveal>
            <ProjectCard project={featured} featured />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 md:gap-8">
            {rest.map((project, index) => (
              <Reveal key={project.id} delay={index * 40} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
