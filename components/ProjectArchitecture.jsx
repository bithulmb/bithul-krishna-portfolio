function DiagramNode({item}) {
  return (
    <div className="rounded-lg border border-line bg-canvas px-3 py-3 text-center">
      <p className="text-sm font-semibold text-accent">{item[0]}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{item[1]}</p>
    </div>
  );
}

export default function ProjectArchitecture({project}) {
  return (
    <figure className="diagram rounded-xl border border-line bg-canvas/75 p-4 sm:p-6">
      <figcaption className="mb-5 text-sm font-semibold">Simplified system diagram</figcaption>
      <div className="mx-auto max-w-xs">
        {project.flow.map((item, index) => (
          <div key={item[0]}>
            {index > 0 && <div aria-hidden="true" className="mx-auto h-4 w-px bg-accent/50" />}
            <DiagramNode item={item} />
          </div>
        ))}
        {project.branches && (
          <>
            <div className="mx-auto h-3 w-px bg-accent/50" aria-hidden="true" />
            <div className="mx-auto h-3 w-1/2 border-x border-t border-accent/50" aria-hidden="true" />
            <div className="grid grid-cols-2 gap-2">
              {project.branches.map(item => <DiagramNode key={item[0]} item={item} />)}
            </div>
          </>
        )}
      </div>
      <p className="mt-5 border-t border-line pt-3 text-sm leading-6 text-muted">{project.side}</p>
    </figure>
  );
}
