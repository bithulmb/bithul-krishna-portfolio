// Compact flow for a project sheet. Lines turn signal blue while the sheet is hovered or focused.
function DiagramNode({item}) {
  return (
    <div className="pipe-box border-[1.5px] bg-sheet px-3 py-2.5 text-center">
      <p className="font-display text-[0.9375rem] font-semibold leading-5">{item[0]}</p>
      <p className="mt-0.5 text-[0.8125rem] leading-5 text-muted">{item[1]}</p>
    </div>
  );
}

function Drop({className = 'h-5'}) {
  return <div aria-hidden="true" className={`pipe mx-auto w-[1.5px] ${className}`} />;
}

export default function ProjectArchitecture({project, caption = 'Simplified system flow'}) {
  return (
    <figure>
      <figcaption className="field-label mb-3">{caption}</figcaption>
      <div className="mx-auto max-w-[17rem]">
        {project.flow.map((item, index) => (
          <div key={item[0]}>
            {index > 0 && <Drop />}
            <DiagramNode item={item} />
          </div>
        ))}
        {project.branches && (
          <>
            <Drop className="h-3" />
            <div aria-hidden="true" className="mx-auto flex w-1/2">
              <div className="pipe h-[1.5px] w-full" />
            </div>
            <div aria-hidden="true" className="mx-auto flex w-1/2 justify-between">
              <div className="pipe h-3 w-[1.5px]" /><div className="pipe h-3 w-[1.5px]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {project.branches.map(item => <DiagramNode key={item[0]} item={item} />)}
            </div>
          </>
        )}
      </div>
      <p className="mt-4 text-[0.875rem] leading-6 text-muted">{project.side}</p>
    </figure>
  );
}
