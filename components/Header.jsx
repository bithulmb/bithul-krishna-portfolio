import {profile} from '@/data/portfolio';

const links = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

export default function Header({home = false}) {
  const homePath = home ? '' : '/';

  return (
    <header className="site-header border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-sm">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-0 py-1.5 sm:py-3">
        <a href={home ? '#top' : '/'} aria-label={`${profile.name}, home`} className="semi-wide inline-flex min-h-11 items-center rounded-sm font-display text-[1.0625rem] font-semibold">
          Bithul Krishna
        </a>
        <nav aria-label="Main navigation" className="-mx-2 flex w-full flex-wrap items-center justify-between text-[0.875rem] sm:mx-0 sm:w-auto sm:justify-end sm:gap-x-1 sm:text-[0.9375rem]">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={`${homePath}${href}`}
              className={`inline-flex min-h-11 items-center rounded-sm px-2 underline-offset-[6px] decoration-[1.5px] transition-colors hover:text-signal hover:underline sm:px-3 ${href === '#contact' ? 'font-semibold text-signal' : 'text-ink'}`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
