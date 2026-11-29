import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Skills from '@/components/Skills';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

async function loadDynamicProjects() {
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('id, title, description, technologies, image_url, code_url, demo_url')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data;
  } catch {
    return [];
  }
}

export default async function Home() {
  const dynamicProjects = await loadDynamicProjects();

  return (
    <main className="pb-24 md:pb-0">
      <Navbar />
      <Hero />
      <About />
      <Projects dynamicProjects={dynamicProjects} />
      <Skills />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
