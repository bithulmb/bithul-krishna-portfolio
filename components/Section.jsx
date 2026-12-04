export default function Section({id, title, description, children}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-10 sm:py-14 lg:py-12">
      <div className="mb-6 sm:mb-8">
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:text-base">{description}</p>}
      </div>
      {children}
    </section>
  );
}
