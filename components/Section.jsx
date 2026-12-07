// Side: heading in a left margin column on large screens. Stacked: heading above full-width content.
export default function Section({id, title, description, stacked = false, children}) {
  const layout = stacked ? '' : 'lg:grid-cols-[15rem_minmax(0,1fr)]';
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`grid gap-x-12 gap-y-6 border-t-[1.5px] border-ink first:border-t-0 py-12 sm:py-16 lg:py-20 ${layout}`}>
      <div className={stacked ? 'flex flex-wrap items-end justify-between gap-x-12 gap-y-3 sm:mb-2' : ''}>
        <h2 id={`${id}-title`} className="wide text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.015em]">{title}</h2>
        {description && <p className={`max-w-[40ch] text-[0.9375rem] leading-6 text-muted ${stacked ? '' : 'mt-3'}`}>{description}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
