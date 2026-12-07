import {education, milestones} from '@/data/portfolio';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-x-12 gap-y-8 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <p className="max-w-[60ch] font-display text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.5]">
          I started in chemical engineering, working with production, R&amp;D and quality teams to improve processes.
          That taught me to pay attention to handoffs. I bring that same approach to integrations like mobile billing, where the app, backend and app store each handle a different part of the workflow.
        </p>
        <dl className="space-y-4 self-start border-t-[1.5px] border-ink pt-4 text-[0.9375rem] leading-6">
          <div>
            <dt className="field-label">Education</dt>
            <dd className="font-semibold">{education.degree}</dd>
            <dd className="text-muted">{education.school}, {education.period}</dd>
          </div>
          <div>
            <dt className="field-label">LeetCode</dt>
            <dd>{milestones.leetcodeProblems} problems solved and a {milestones.leetcodeBadgeDays}-day badge</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
