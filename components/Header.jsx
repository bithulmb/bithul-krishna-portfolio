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
    <header className="site-header border-b border-line bg-canvas/95 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-3 sm:py-3">
        <a href={home ? '#top' : '/'} aria-label={`${profile.name}, home`} className="flex min-h-10 items-center gap-2.5 text-sm font-semibold">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg border border-accent/40 bg-accent/10 font-mono text-accent">bk.</span>
          <span>Bithul Krishna<span className="text-accent">.</span></span>
        </a>
        <nav aria-label="Main navigation" className="flex w-full flex-wrap items-center justify-between gap-x-1 text-xs sm:w-auto sm:gap-x-4 sm:text-sm">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={`${homePath}${href}`}
              className={`inline-flex min-h-10 items-center rounded-md px-0.5 transition hover:text-accent min-[360px]:px-1 ${href === '#contact' ? 'font-semibold text-accent sm:border sm:border-line sm:px-3' : 'text-muted'}`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
