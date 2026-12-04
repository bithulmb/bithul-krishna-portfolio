import {education, milestones} from '@/data/portfolio';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About me">
      <p className="max-w-2xl text-base leading-7 text-muted">
        I started in chemical engineering, working with production, R&amp;D and quality teams to improve processes.
        That taught me to pay attention to handoffs. I bring that same approach to integrations like mobile billing, where the app, backend and app store each handle a different part of the workflow.
      </p>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
        <li><span className="font-semibold text-slate-100">{education.degree}</span> · {education.school} · {education.period}</li>
        <li className="text-xs"><span className="font-medium">LeetCode</span> · {milestones.leetcodeProblems} problems solved and a {milestones.leetcodeBadgeDays}-day badge</li>
      </ul>
    </Section>
  );
}
