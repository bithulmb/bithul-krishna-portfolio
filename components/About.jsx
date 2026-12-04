import {education, milestones} from '@/data/portfolio';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About me">
      <p className="max-w-2xl text-base leading-7 text-muted">
        I started in chemical engineering, where I worked with production, R&amp;D and quality teams on process improvement.
        That experience shaped how I approach software today, especially when a system spans multiple teams or needs to be reliable in production.
      </p>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
        <li><span className="font-semibold text-slate-100">{education.degree}</span> · {education.school} · {education.period}</li>
        <li><span className="font-semibold text-slate-100">LeetCode</span> · {milestones.leetcodeProblems} problems solved and a {milestones.leetcodeBadgeDays}-day badge</li>
      </ul>
    </Section>
  );
}
