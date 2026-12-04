import {profile} from '@/data/portfolio';
import Icon from './Icon';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-10 sm:py-14 lg:py-16">
      <div className="contact-panel rounded-xl border border-line bg-panel p-6 sm:p-10">
        <h2 id="contact-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Get in touch</h2>
        <p className="mt-3 max-w-prose text-base leading-7 text-muted">Reach out about Python backend or applied AI work.</p>
        <a href={`mailto:${profile.email}`} className="mt-3 inline-block break-all text-base text-muted underline underline-offset-4 hover:text-accent">
          {profile.email}
        </a>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="secondary-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Icon name="external" className="h-4 w-4" />
          </a>
          <a className="secondary-btn" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <Icon name="external" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
