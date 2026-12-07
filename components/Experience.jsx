import Link from 'next/link';
import {experience, projects} from '@/data/portfolio';
import Section from './Section';

export default function Experience() {
  const [current, ...earlierExperience] = experience;

  return (
    <Section id="experience" title="Experience" description="From chemical process work to backend engineering.">
      <article aria-labelledby="current-role" className="sheet">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-2 p-5 sm:p-8">
          <div>
            <h3 id="current-role" className="semi-wide text-[1.5rem] font-semibold leading-tight">{current.role}</h3>
            <p className="mt-1 text-[1.0625rem] font-semibold text-signal">{current.company}</p>
          </div>
          <p className="text-[0.9375rem] leading-6 text-muted sm:text-right">
            {current.period}<br />{current.location}
          </p>
        </div>
        <ul className="max-w-measure space-y-2.5 px-5 pb-6 text-[1rem] leading-7 sm:px-8 sm:pb-8">
          {current.bullets.map(bullet => (
            <li key={bullet} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-[1.5px] before:w-2.5 before:bg-ink">{bullet}</li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-0 border-t-[1.5px] border-ink px-5 py-2 text-[0.9375rem] sm:px-8">
          <span className="field-label">Selected projects</span>
          {projects.map(project => (
            <Link key={project.id} href={project.href ?? `#${project.id}`} className="text-link inline-flex min-h-11 items-center">
              {project.title}
            </Link>
          ))}
        </div>
      </article>

      <h3 className="mt-10 text-[1rem] font-semibold">Earlier experience</h3>
      <ol className="mt-3 border-t-[1.5px] border-ink">
        {earlierExperience.map(job => (
          <li key={job.company} className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[11.5rem_minmax(0,1fr)]">
            <p className="text-[0.9375rem] leading-6 text-muted">{job.period}</p>
            <div>
              <p className="font-semibold leading-6">{job.role}<span className="font-normal text-muted">, {job.company}</span></p>
              <p className="mt-1 max-w-measure text-[0.9375rem] leading-6 text-muted">{job.bullets[0]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
