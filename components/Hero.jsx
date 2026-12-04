import Link from 'next/link';
import {aiTutor, profile} from '@/data/portfolio';
import Icon from './Icon';

const focus = [
  ['layers', 'Backend APIs', 'Django · FastAPI · Celery'],
  ['spark', 'Applied AI', 'Live voice · Local inference'],
  ['shield', 'Secure integrations', 'Billing · Financial APIs'],
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero py-10 sm:py-16 lg:pb-12 lg:pt-14">
      <div className="shell grid items-center gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] xl:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold text-slate-100 sm:text-base">{profile.name}</p>
          <h1 id="hero-title" className="max-w-2xl text-[clamp(2.25rem,5.5vw,4.65rem)] font-semibold leading-[1.06] tracking-[-0.055em] 2xl:text-[5.3rem]">
            {profile.headline} <span className="inline-block text-accent">· {profile.focus}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8 2xl:text-xl">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={aiTutor.href} className="primary-btn gap-2 px-3.5 sm:px-5">
              Read the AI Tutor case study <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <a href={profile.resume} download className="secondary-btn gap-2 px-3.5 sm:px-5">
              <Icon name="download" className="h-4 w-4" /> Download résumé
            </a>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted">{profile.location}</p>
        </div>

        <aside aria-label="Engineering focus" className="hidden rounded-xl border border-line bg-panel/90 shadow-xl lg:block">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="text-sm font-medium text-slate-100">Engineering focus</p>
            <div aria-hidden="true" className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent/70" />
              <span className="h-2 w-2 rounded-full bg-accent/40" />
              <span className="h-2 w-2 rounded-full bg-accent/20" />
            </div>
          </div>
          <ul className="divide-y divide-line px-5">
            {focus.map(([icon, title, description]) => (
              <li key={title} className="flex items-center gap-3 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-canvas text-accent">
                  <Icon name={icon} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-0.5 text-sm text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
