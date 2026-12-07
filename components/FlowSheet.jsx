// AI Tutor system drawn as a process flow sheet.
// Square boxes: the product's own clients and backend. Rounded vessels: external services.
// Solid ink: request path. Signal blue: live audio. Dashed: store webhooks.

const INK = '#18242B';
const SIGNAL = '#2348D0';
const MUTED = '#4A5A61';

const nodes = [
  {x: 16, y: 16, w: 204, h: 68, title: 'Web, iOS, Android', sub: 'Practice and purchases'},
  {x: 260, y: 16, w: 124, h: 68, title: 'Stripe', sub: 'Web checkout', external: true},
  {x: 16, y: 168, w: 204, h: 68, title: 'Django / DRF', sub: 'App and billing APIs'},
  {x: 260, y: 168, w: 124, h: 68, title: 'ElevenLabs', sub: 'Live voice', external: true},
  {x: 16, y: 308, w: 150, h: 68, title: 'Celery / Redis', sub: 'Background jobs'},
  {x: 236, y: 308, w: 148, h: 68, title: 'App stores', sub: 'Apple, Google Play', external: true},
];

// d: path, arrow: [x, y, direction], label: [x, y, text]
const lines = [
  {d: 'M118 84 V160', arrow: [118, 168, 'down'], delay: 150},
  {d: 'M220 50 H252', arrow: [260, 50, 'right'], delay: 350},
  {d: 'M200 84 V122 H322 V160', arrow: [322, 168, 'down'], label: [208, 114, 'audio over WebSocket'], signal: true, delay: 550},
  {d: 'M90 236 V300', arrow: [90, 308, 'down'], label: [98, 276, 'tasks'], delay: 900},
  {d: 'M236 342 H190 V244', arrow: [190, 236, 'up'], label: [198, 290, 'refund webhooks'], dashed: true, delay: 1100},
];

const arrowPoints = {
  down: (x, y) => `${x - 5},${y - 9} ${x + 5},${y - 9} ${x},${y}`,
  up: (x, y) => `${x - 5},${y + 9} ${x + 5},${y + 9} ${x},${y}`,
  right: (x, y) => `${x - 9},${y - 5} ${x - 9},${y + 5} ${x},${y}`,
};

function Node({x, y, w, h, title, sub, external}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={external ? 22 : 0} fill="#F3F6F4" stroke={INK} strokeWidth="1.5" />
      <text x={x + 14} y={y + 30} fill={INK} fontSize="15" fontWeight="650" style={{fontFamily: 'var(--font-archivo)'}}>{title}</text>
      <text x={x + 14} y={y + 50} fill={MUTED} fontSize="12.5" style={{fontFamily: 'var(--font-public-sans)'}}>{sub}</text>
    </g>
  );
}

function Line({d, arrow, label, signal, dashed, delay}) {
  const color = signal ? SIGNAL : INK;
  const arrowDelay = {'--delay': `${delay + 600}ms`};
  return (
    <g>
      {dashed ? (
        <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="5 4" className="flow-fade" style={{'--delay': `${delay}ms`}} />
      ) : (
        <path d={d} fill="none" stroke={color} strokeWidth={signal ? 2.25 : 1.5} pathLength="1" className="flow-line" style={{'--delay': `${delay}ms`}} />
      )}
      <polygon points={arrowPoints[arrow[2]](arrow[0], arrow[1])} fill={color} className="flow-fade" style={arrowDelay} />
      {label && (
        <text x={label[0]} y={label[1]} fill={signal ? SIGNAL : MUTED} fontSize="11.5" className="flow-fade" style={{...arrowDelay, fontFamily: 'var(--font-jetbrains)'}}>{label[2]}</text>
      )}
    </g>
  );
}

function LegendSwatch({kind}) {
  const common = {x1: 1, y1: 7, x2: 31, y2: 7, strokeWidth: kind === 'signal' ? 2.25 : 1.5};
  if (kind === 'box' || kind === 'vessel') {
    return (
      <svg width="32" height="16" viewBox="0 0 32 16" aria-hidden="true" className="shrink-0">
        <rect x="1" y="1" width="30" height="14" rx={kind === 'vessel' ? 7 : 0} fill="#F3F6F4" stroke={INK} strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width="32" height="14" viewBox="0 0 32 14" aria-hidden="true" className="shrink-0">
      <line {...common} stroke={kind === 'signal' ? SIGNAL : INK} strokeDasharray={kind === 'dashed' ? '5 4' : undefined} />
    </svg>
  );
}

const legend = [
  ['box', 'Product clients and backend'],
  ['vessel', 'External service'],
  ['solid', 'Request path'],
  ['signal', 'Live audio, outside Django'],
  ['dashed', 'Store webhook'],
];

export default function FlowSheet({id, title, description}) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  return (
    <figure className="sheet">
      <div className="px-3 pb-2 pt-3 sm:px-5 sm:pt-5">
        <svg viewBox="0 0 400 392" role="img" aria-labelledby={titleId} aria-describedby={descId} className="h-auto w-full">
          <title id={titleId}>{title}</title>
          <desc id={descId}>{description}</desc>
          {lines.map(line => <Line key={line.d} {...line} />)}
          {nodes.map(node => <Node key={node.title} {...node} />)}
        </svg>
      </div>
      <figcaption className="grid border-t-[1.5px] border-ink sm:grid-cols-[minmax(0,1fr)_auto]">
        <ul aria-label="Legend" className="grid grid-cols-1 gap-x-5 gap-y-1.5 px-4 py-3 text-[0.8125rem] leading-5 text-muted min-[420px]:grid-cols-2 sm:px-5">
          {legend.map(([kind, label]) => (
            <li key={kind} className="flex items-center gap-2.5"><LegendSwatch kind={kind} />{label}</li>
          ))}
        </ul>
        <div className="flex items-end border-t border-rule px-4 py-3 sm:border-l-[1.5px] sm:border-t-0 sm:border-ink sm:px-5">
          <p className="text-[0.8125rem] leading-5">
            <span className="block text-muted">Drawing</span>
            <span className="semi-wide font-display font-semibold">AI Tutor, simplified</span>
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
