import {profile} from '@/data/portfolio';
import Icon from './Icon';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t-[1.5px] border-ink py-12 sm:py-16 lg:py-20">
      <h2 id="contact-title" className="wide text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.015em]">Get in touch</h2>
      <p className="mt-3 max-w-[48ch] text-[1.0625rem] leading-7 text-muted">Reach out about Python backend or applied AI work. Based in {profile.location}.</p>
      <a
        href={`mailto:${profile.email}`}
        className="wide mt-8 inline-block rounded-sm font-display text-[clamp(1.35rem,4.6vw,3.25rem)] font-semibold leading-tight tracking-[-0.02em] underline decoration-signal decoration-2 underline-offset-[0.2em] transition-colors [overflow-wrap:anywhere] hover:text-signal"
      >
        {profile.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn-secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <Icon name="external" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
        </a>
        <a className="btn-secondary" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub <Icon name="external" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
        </a>
        <a className="btn-secondary" href={profile.resume} download>
          <Icon name="download" className="h-4 w-4" /> Download résumé
        </a>
      </div>
    </section>
  );
}
