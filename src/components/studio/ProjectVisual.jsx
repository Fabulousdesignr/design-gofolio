// The visual identity for a featured project: its screenshot, or for
// Bizdecode (in development, no public screens yet) an abstract composition
// that makes no claims about features.
export default function ProjectVisual({ project, eager = false, small = false, className = '' }) {
  if (!project.image) return <BizdecodeVisual className={className} />;

  // Frames that travel between gallery and index must paint on their first
  // frame, so they decode synchronously; everything else decodes off-thread.
  return (
    <img
      src={small && project.thumb ? project.thumb : project.image}
      alt={project.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      draggable="false"
      className={className}
    />
  );
}

export function BizdecodeVisual({ className = '' }) {
  return (
    <div className={`bz-visual ${className}`} role="img" aria-label="Bizdecode, in development">
      <div className="bz-grid" />
      <svg className="bz-radar" viewBox="0 0 200 200" aria-hidden="true">
        {[96, 72, 48, 24].map((r) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="rgba(199,244,100,0.22)"
            strokeWidth="0.6"
          />
        ))}
        <line x1="100" y1="4" x2="100" y2="196" stroke="rgba(199,244,100,0.12)" strokeWidth="0.5" />
        <line x1="4" y1="100" x2="196" y2="100" stroke="rgba(199,244,100,0.12)" strokeWidth="0.5" />
        <g className="bz-sweep">
          <defs>
            <linearGradient id="bz-sweep-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="rgba(199,244,100,0)" />
              <stop offset="1" stopColor="rgba(199,244,100,0.45)" />
            </linearGradient>
          </defs>
          <path d="M100 100 L196 100 A96 96 0 0 0 168 32 Z" fill="url(#bz-sweep-grad)" />
        </g>
        <circle cx="138" cy="70" r="2.6" fill="#c7f464" />
        <circle cx="64" cy="128" r="1.8" fill="#c7f464" opacity="0.7" />
        <circle cx="122" cy="146" r="1.4" fill="#c7f464" opacity="0.5" />
      </svg>
      <span className="bz-tag">In development</span>
      <span className="bz-word">Bizdecode</span>
      <span className="bz-sub">Discovery · Validation</span>
    </div>
  );
}
