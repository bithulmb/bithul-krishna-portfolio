import {skills} from '@/data/portfolio';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <dl className="border-t-[1.5px] border-ink">
        {skills.map(group => (
          <div className="grid gap-x-8 gap-y-2 border-b border-rule py-4 sm:grid-cols-[13rem_minmax(0,1fr)]" key={group.title}>
            <dt className="font-semibold leading-8">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map(item => <li className="tag" key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
