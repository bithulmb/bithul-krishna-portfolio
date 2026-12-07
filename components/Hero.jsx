import Link from 'next/link';
import {aiTutor, profile} from '@/data/portfolio';
import FlowSheet from './FlowSheet';
import Icon from './Icon';

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b-[1.5px] border-ink">
      <div className="shell grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14 lg:py-20">
        <div>
          <p className="text-base font-semibold leading-6">{profile.name}</p>
          <h1 id="hero-title" className="wide mt-5 max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.6rem)] font-[650] leading-[1.02] tracking-[-0.025em]">
            {profile.headline}, {profile.focus}.
          </h1>
          <p className="semi-wide mt-6 max-w-[34ch] font-display text-[clamp(1.25rem,2vw,1.5rem)] font-medium leading-[1.35]">
            Chemical engineer turned backend engineer. I still think in process flows.
          </p>
          <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-7 text-muted sm:text-lg sm:leading-8">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={aiTutor.href} className="btn-primary">Read the AI Tutor case study</Link>
            <a href={profile.resume} download className="btn-secondary">
              <Icon name="download" className="h-4 w-4" /> Download résumé
            </a>
          </div>
        </div>

        <FlowSheet
          id="hero-flow"
          title={`${aiTutor.title}: simplified system flow`}
          description={aiTutor.decision}
        />
      </div>
    </section>
  );
}
