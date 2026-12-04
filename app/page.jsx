import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Contact from '@/components/Contact';
import {profile} from '@/data/portfolio';
import {pageMetadata} from './site-metadata';

export const metadata = pageMetadata({
  title: `${profile.name} | Software Engineer, Backend & Applied AI`,
  description: 'Bithul Krishna M B builds Python backends for real-time voice, web and mobile payments, and privacy-aware financial tools.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <Header home />
      <main id="main" tabIndex={-1}>
        <Hero />
        <div className="shell">
          <Projects />
          <Experience />
          <Skills />
          <About />
          <Contact />
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-muted">
          <p>© {profile.name}</p>
          <a href="#top" className="rounded py-2 hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
