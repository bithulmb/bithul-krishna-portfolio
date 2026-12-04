import {projects} from '@/data/portfolio';
import Icon from './Icon';
import ProjectArchitecture from './ProjectArchitecture';
import Section from './Section';

function FeaturedProject({project}) {
  return (
    <article id={project.id} className="flex flex-col rounded-xl border border-accent/40 bg-panel p-5 sm:p-6 md:col-span-2 xl:col-span-1">
      <p className="eyebrow mb-2">{project.category}</p>
      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
      <p className="mt-3 max-w-prose text-sm leading-6 text-muted sm:text-base">{project.description}</p>
      <p className="mb-4 mt-4 max-w-prose text-sm leading-6 text-muted">
        <span className="font-semibold text-slate-100">My contribution</span>
        <br />
        {project.contribution[0]}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 border-t border-line pt-1">
        <a href={project.href} className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-accent hover:underline">
          Read the case study <span className="sr-only">for {project.title}</span><Icon name="arrow" className="h-4 w-4" />
        </a>
        <p className="py-1 text-xs font-medium text-muted">
          {project.proofDetail}
        </p>
      </div>
    </article>
  );
}

function ProjectCard({project}) {
  const [leadContribution, ...otherContributions] = project.contribution;

  return (
    <article id={project.id} className="flex flex-col rounded-xl border border-line bg-panel p-5 sm:p-6">
      <p className="eyebrow mb-2">{project.category}</p>
      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
      <p className="mt-3 max-w-prose text-sm leading-6 text-muted">{project.description}</p>
      <p className="mb-4 mt-4 max-w-prose text-sm leading-6 text-muted">
        <span className="font-semibold text-slate-100">My contribution</span>
        <br />
        {leadContribution}
      </p>
      <details className="mt-auto border-t border-line pt-1">
        <summary className="min-h-11 cursor-pointer rounded py-3 text-sm font-semibold text-accent hover:underline">
          See engineering details <span className="sr-only">for {project.title}</span>
        </summary>
        <div className="space-y-4 pb-1 text-sm leading-6 text-muted">
          <p>{project.challenge}</p>
          <ul className="list-disc space-y-1 pl-5">
            {otherContributions.map(contribution => <li key={contribution}>{contribution}</li>)}
          </ul>
          <div>
            <h4 className="font-semibold text-slate-100">What shipped</h4>
            <p>{project.outcome}</p>
            <p className="mt-1 text-accent">{project.proof} · {project.proofDetail}</p>
          </div>
          <ProjectArchitecture project={project} />
          <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
            {project.stack.map(skill => <li className="tag" key={skill}>{skill}</li>)}
          </ul>
        </div>
      </details>
    </article>
  );
}

export default function Projects() {
  const [featured, ...otherProjects] = projects;

  return (
    <Section id="work" title="Selected work" description="Production projects in applied AI, payments and financial integrations.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1fr] has-[details[open]]:items-start">
        <FeaturedProject project={featured} />
        {otherProjects.map(project => <ProjectCard project={project} key={project.id} />)}
      </div>
    </Section>
  );
}
