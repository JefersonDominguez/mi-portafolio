import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJsSquare,
  FaPhp,
  FaReact,
  FaNodeJs,
  FaLaravel,
  FaCode,
  FaDatabase,
} from 'react-icons/fa';
import { SiTailwindcss, SiPrisma, SiPostgresql, SiCpanel, SiCloudflare, SiSupabase, SiVercel, SiGithub } from 'react-icons/si';
import { VscTerminalPowershell } from 'react-icons/vsc';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

const groups = [
  {
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: FaHtml5, hover: 'group-hover:text-[#e34f26]' },
      { name: 'CSS', icon: FaCss3Alt, hover: 'group-hover:text-[#1572b6]' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, hover: 'group-hover:text-[#38bdf8]' },
      { name: 'Bootstrap', icon: FaBootstrap, hover: 'group-hover:text-[#7952b3]' },
      { name: 'JavaScript', icon: FaJsSquare, hover: 'group-hover:text-[#f7df1e]' },
      { name: 'React', icon: FaReact, hover: 'group-hover:text-[#61dafb]' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'PHP', icon: FaPhp, hover: 'group-hover:text-[#777bb4]' },
      { name: 'Node.js', icon: FaNodeJs, hover: 'group-hover:text-[#68a063]' },
      { name: 'Laravel', icon: FaLaravel, hover: 'group-hover:text-[#ff2d20]' },
      { name: 'Express', icon: FaCode, hover: 'group-hover:text-white' },
    ],
  },
  {
    label: 'Datos',
    items: [
      { name: 'Prisma', icon: SiPrisma, hover: 'group-hover:text-[#5a67d8]' },
      { name: 'MySQL', icon: FaDatabase, hover: 'group-hover:text-[#00758f]' },
      { name: 'PostgreSQL', icon: SiPostgresql, hover: 'group-hover:text-[#336791]' },
    ],
  },
  {
    label: 'Infraestructura',
    items: [
      { name: 'cPanel', icon: SiCpanel, hover: 'group-hover:text-[#ff6c2c]' },
      { name: 'Cloudflare', icon: SiCloudflare, hover: 'group-hover:text-[#f38020]' },
      { name: 'Supabase', icon: SiSupabase, hover: 'group-hover:text-[#3ecf8e]' },
      { name: 'Vercel', icon: SiVercel, hover: 'group-hover:text-white' },
      { name: 'GitHub', icon: SiGithub, hover: 'group-hover:text-white' },
      { name: 'PowerShell', icon: VscTerminalPowershell, hover: 'group-hover:text-[#5391fe]' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 scroll-mb-28 w-full bg-[#07070b] px-5 py-16 text-white md:scroll-mb-0 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="03 — Stack"
            title="Habilidades"
            description="Herramientas con las que diseño interfaces, armo la lógica y publico cada producto."
          />
        </Reveal>

        <div className="mt-10 space-y-8 md:mt-12 md:space-y-10">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#a1a1aa]">
                {group.label}
              </p>
              <div className={`grid grid-cols-2 gap-3 ${group.items.length > 4 ? 'sm:grid-cols-3 lg:grid-cols-6' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
                {group.items.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <Reveal key={skill.name} delay={index * 40} className="h-full">
                      <div className="group flex h-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#111118] px-3 py-4 transition-colors duration-300 hover:border-white/20 hover:bg-[#16161d] md:px-4 md:py-5">
                        <Icon className={`mb-3 text-3xl text-[#8b5cf6] transition-colors duration-300 ${skill.hover}`} />
                        <span className="text-center text-sm font-medium text-white">{skill.name}</span>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
