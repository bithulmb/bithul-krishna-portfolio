import Link from 'next/link';
import {projects} from '@/data/portfolio';
import ProjectArchitecture from './ProjectArchitecture';
import Section from './Section';

function ProjectSheet({project}) {
  const [domain, focus] = project.category.split(' · ');

  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="sheet group scroll-mt-24">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="p-5 sm:p-8">
          <h3 id={`${project.id}-title`} className="semi-wide text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.15] tracking-[-0.01em]">
            {project.title}
          </h3>
          <p className="mt-3 max-w-[60ch] text-[1.0625rem] leading-7 text-muted">{project.description}</p>

          <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-rule pt-6 md:grid-cols-[1fr_1.35fr_1fr]">
            <div>
              <dt className="field-label">Problem</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-6">{project.challenge}</dd>
            </div>
            <div>
              <dt className="field-label">What I built</dt>
              <dd className="mt-1.5">
                <ul className="space-y-2 text-[0.9375rem] leading-6">
                  {project.contribution.map(item => (
                    <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-[1.5px] before:w-2 before:bg-ink">{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="field-label">Outcome</dt>
              <dd className="mt-1.5 border-l-2 border-signal pl-3 text-[0.9375rem] font-medium leading-6">{project.outcome}</dd>
            </div>
          </dl>
        </div>

        <div className="border-t-[1.5px] border-ink p-5 sm:p-8 lg:border-l-[1.5px] lg:border-t-0">
          <ProjectArchitecture project={project} />
        </div>
      </div>

      {/* Title block, as on an engineering drawing */}
      <div className="grid grid-cols-2 border-t-[1.5px] border-ink text-[0.9375rem] md:grid-cols-[10rem_10rem_minmax(0,1fr)_auto]">
        <div className="border-r border-rule px-5 py-3 sm:px-8 md:px-5">
          <p className="field-label">Domain</p>
          <p className="font-semibold">{domain}</p>
        </div>
        <div className="px-5 py-3 md:border-r md:border-rule">
          <p className="field-label">Focus</p>
          <p className="font-semibold">{focus}</p>
        </div>
        <div className="col-span-2 border-t border-rule px-5 py-3 sm:px-8 md:col-span-1 md:border-t-0 md:px-5">
          <p className="field-label" id={`${project.id}-stack`}>Stack</p>
          <ul aria-labelledby={`${project.id}-stack`} className="mt-1 flex flex-wrap gap-1.5">
            {project.stack.map(skill => <li className="tag" key={skill}>{skill}</li>)}
          </ul>
        </div>
        {project.href && (
          <div className="col-span-2 flex items-center border-t-[1.5px] border-ink px-5 py-3 sm:px-8 md:col-span-1 md:border-l-[1.5px] md:border-t-0 md:px-6">
            <Link href={project.href} className="text-link inline-flex min-h-11 items-center">
              Read the case study<span className="sr-only">: {project.title}</span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="work" stacked title="Selected work" description="Projects in applied AI, payments and financial data integrations.">
      <div className="space-y-8 sm:space-y-10">
        {projects.map(project => <ProjectSheet project={project} key={project.id} />)}
      </div>
    </Section>
  );
}
