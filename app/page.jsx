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
  title: `${profile.name} | ${profile.headline} · ${profile.focus}`,
  description: 'Bithul Krishna M B builds Django and FastAPI services for real-time AI voice, web and mobile billing, and secure financial data integrations.',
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
