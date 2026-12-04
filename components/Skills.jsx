import {skills} from '@/data/portfolio';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map(group => (
          <div className="rounded-xl border border-line bg-panel p-5" key={group.title}>
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map(item => <li className="tag" key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
