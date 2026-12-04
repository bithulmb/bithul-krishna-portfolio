import Header from '@/components/Header';
import Icon from '@/components/Icon';
import ProjectArchitecture from '@/components/ProjectArchitecture';
import {aiTutor, profile} from '@/data/portfolio';
import {pageMetadata} from '../../site-metadata';

export const metadata = pageMetadata({
  title: `${aiTutor.title} Case Study | ${profile.name}`,
  description: 'How I integrated real-time voice, mobile billing and Stripe for an AI exam-prep platform on web, iOS and Android.',
  path: aiTutor.href,
});

export default function AiTutorCaseStudy() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <article aria-labelledby="case-title">
          <header className="hero border-b border-line py-8 sm:py-12">
            <div className="shell">
              <a href="/#work" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-accent hover:underline">
                <Icon name="arrow" className="h-4 w-4 rotate-180" /> All projects
              </a>
              <p className="eyebrow mb-3 mt-5">{aiTutor.category}</p>
              <h1 id="case-title" className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{aiTutor.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">{aiTutor.description}</p>
            </div>
          </header>

          <div className="shell py-8 sm:py-12">
            <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
              <section aria-labelledby="contribution-title" className="rounded-xl border border-line bg-panel p-5 sm:p-6">
                <h2 id="contribution-title" className="text-xl font-semibold">My contribution</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-muted">
                  {aiTutor.contribution.map(contribution => <li key={contribution}>{contribution}</li>)}
                </ul>
              </section>
              <section aria-labelledby="outcome-title" className="rounded-xl border border-accent/30 bg-panel p-5 sm:p-6">
                <h2 id="outcome-title" className="text-xl font-semibold">What shipped</h2>
                <p className="mt-3 text-base leading-7 text-muted">{aiTutor.outcome}</p>
              </section>
            </div>

            <section aria-labelledby="design-title" className="mt-10 grid items-start gap-6 border-t border-line pt-8 md:grid-cols-[1.4fr_1fr] sm:mt-12 sm:pt-10">
              <div>
                <h2 id="design-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">How voice and billing fit together</h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{aiTutor.challenge}</p>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{aiTutor.decision}</p>
                <h3 className="mt-6 text-base font-semibold">How mobile refunds reach the backend</h3>
                <p className="mt-2 max-w-2xl text-base leading-7 text-muted">{aiTutor.refundFlow}</p>
                <h3 className="mt-6 text-sm font-semibold">Technology stack</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {aiTutor.stack.map(skill => <li key={skill} className="tag">{skill}</li>)}
                </ul>
              </div>
              <ProjectArchitecture project={aiTutor} />
            </section>
          </div>
        </article>
      </main>
      <footer className="border-t border-line">
        <div className="shell flex flex-wrap gap-3 py-6">
          <a href="/#work" className="secondary-btn"><Icon name="arrow" className="h-4 w-4 rotate-180" /> All projects</a>
          <a href="/#contact" className="secondary-btn"><Icon name="mail" className="h-4 w-4" /> Get in touch</a>
        </div>
      </footer>
    </>
  );
}
