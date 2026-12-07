import Link from 'next/link';
import FlowSheet from '@/components/FlowSheet';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import {aiTutor, profile} from '@/data/portfolio';
import {pageMetadata} from '../../site-metadata';

export const metadata = pageMetadata({
  title: `${aiTutor.title} Case Study | ${profile.name}`,
  description: 'How I integrated real-time voice, mobile billing and Stripe for an AI exam-prep platform on web, iOS and Android.',
  path: aiTutor.href,
});

function Block({id, title, children}) {
  return (
    <section aria-labelledby={id} className="grid gap-x-12 gap-y-3 border-t-[1.5px] border-ink first:border-t-0 py-8 sm:py-10 md:grid-cols-[13rem_minmax(0,1fr)]">
      <h2 id={id} className="semi-wide text-[1.25rem] font-semibold leading-snug">{title}</h2>
      <div className="max-w-measure text-[1.0625rem] leading-7">{children}</div>
    </section>
  );
}

export default function AiTutorCaseStudy() {
  const [domain, focus] = aiTutor.category.split(' · ');

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <article aria-labelledby="case-title">
          <header className="border-b-[1.5px] border-ink">
            <div className="shell grid items-center gap-10 py-8 sm:py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:py-16">
              <div>
                <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-[0.9375rem] font-semibold text-signal hover:underline">
                  <Icon name="arrow" className="h-4 w-4 rotate-180" /> All projects
                </Link>
                <h1 id="case-title" className="wide mt-6 text-[clamp(2.2rem,4.8vw,4rem)] font-[650] leading-[1.04] tracking-[-0.025em]">{aiTutor.title}</h1>
                <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-7 text-muted sm:text-lg sm:leading-8">{aiTutor.description}</p>
                <dl className="mt-8 grid max-w-md grid-cols-2 border-t-[1.5px] border-ink pt-3 text-[0.9375rem]">
                  <div><dt className="field-label">Domain</dt><dd className="font-semibold">{domain}</dd></div>
                  <div><dt className="field-label">Focus</dt><dd className="font-semibold">{focus}</dd></div>
                </dl>
              </div>
              <FlowSheet id="case-flow" title={`${aiTutor.title}: simplified system flow`} description={aiTutor.decision} />
            </div>
          </header>

          <div className="shell py-4 sm:py-8">
            <Block id="challenge-title" title="The problem">
              <p>{aiTutor.challenge}</p>
            </Block>
            <Block id="contribution-title" title="My contribution">
              <ul className="space-y-3">
                {aiTutor.contribution.map(item => (
                  <li key={item} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-[1.5px] before:w-2.5 before:bg-ink">{item}</li>
                ))}
              </ul>
            </Block>
            <Block id="design-title" title="How voice and billing fit together">
              <p>{aiTutor.decision}</p>
            </Block>
            <Block id="refund-title" title="How mobile refunds reach the backend">
              <p>{aiTutor.refundFlow}</p>
            </Block>
            <Block id="outcome-title" title="What shipped">
              <p className="border-l-2 border-signal pl-4 font-medium">{aiTutor.outcome}</p>
            </Block>
            <Block id="stack-title" title="Technology stack">
              <ul className="flex flex-wrap gap-1.5">
                {aiTutor.stack.map(skill => <li key={skill} className="tag">{skill}</li>)}
              </ul>
            </Block>
          </div>
        </article>
      </main>
      <footer className="border-t-[1.5px] border-ink">
        <div className="shell flex flex-wrap gap-3 py-6">
          <Link href="/#work" className="btn-secondary"><Icon name="arrow" className="h-4 w-4 rotate-180" /> All projects</Link>
          <Link href="/#contact" className="btn-primary"><Icon name="mail" className="h-4 w-4" /> Get in touch</Link>
        </div>
      </footer>
    </>
  );
}
