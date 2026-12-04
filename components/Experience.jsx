import {experience, projects} from '@/data/portfolio';
import Section from './Section';

export default function Experience() {
  const [current, ...earlierExperience] = experience;

  return (
    <Section id="experience" title="Experience">
      <article className="rounded-xl border border-line bg-panel p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div>
            <h3 className="text-xl font-semibold">{current.role}</h3>
            <p className="mt-1 font-medium text-accent">{current.company}</p>
          </div>
          <p className="text-sm leading-6 text-muted sm:text-right">
            {current.period}<br />{current.location}
          </p>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          {current.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 border-t border-line pt-3 text-sm">
          <span className="font-medium">Selected projects</span>
          {projects.map(project => (
            <a key={project.id} href={project.href ?? `#${project.id}`} className="rounded py-2 text-accent underline decoration-accent/45 underline-offset-4 hover:decoration-accent">
              {project.title}
            </a>
          ))}
        </div>
      </article>

      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold">Earlier experience</h3>
        <ol className="divide-y divide-line">
          {earlierExperience.map(job => (
            <li key={job.company} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 text-sm leading-6">
              <p>{job.role} <span className="text-muted">· {job.company}</span></p>
              <p className="text-muted">{job.period}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
