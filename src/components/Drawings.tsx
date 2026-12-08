/**
 * The two "Plan" drawings. Both are illustrative diagrams, labelled as such in
 * their captions — they are not plans of any real client property.
 *
 * Callout numbers on the suite plan match the order of
 * commercial.janitorial.items, which the homepage lists as the drawing's key.
 */

const MONO = "var(--font-mono)";

/** FIG. 1 — a typical commercial suite with numbered janitorial callouts. */
export function SuitePlan({ className }: { className?: string }) {
  const callouts: [number, number][] = [
    [300, 230], // 1 floor cleaning — circulation
    [530, 140], // 2 surfaces — offices
    [230, 350], // 3 restrooms
    [560, 380], // 4 trash — open office
    [110, 360], // 5 breakroom
    [140, 130], // 6 lobby / reception
    [200, 66], //  7 glass — reception glazing
    [460, 330], // 8 high-touch — open office
    [350, 120], // 9 conference
  ];
  return (
    <svg
      viewBox="0 0 640 450"
      role="img"
      aria-label="Illustrative floor plan of a commercial suite, with a numbered callout in each area matching the list of routine janitorial services"
      className={className}
      style={{ fontFamily: MONO }}
    >
      <g stroke="#9aa4b1" strokeWidth="1">
        <path d="M20 12h600M20 7v10M620 7v10" />
      </g>
      <rect x="20" y="30" width="600" height="400" fill="#f6f7f9" stroke="#12161c" strokeWidth="6" />
      <g stroke="#12161c" strokeWidth="3" fill="none">
        <path d="M260 30v120M260 180v20M440 30v80M440 140v120M20 200h90M140 200h300M20 260h300M350 260h270M200 260v170M320 260v40M320 330v100M260 300v130" />
      </g>
      <g stroke="#2348c9" strokeWidth="1" fill="none" strokeDasharray="3 3">
        <path d="M260 150a30 30 0 0 1 30 30M440 110a30 30 0 0 1 30 30M110 200a30 30 0 0 0 30-30M320 300a30 30 0 0 0 30-30" />
      </g>
      <g stroke="#2348c9" strokeWidth="5">
        <path d="M40 30h200M280 30h140M470 30h130" />
      </g>
      {/* Room names are hidden on phones, where they would be too small to read. */}
      <g fontSize="12" fill="#5b6573" letterSpacing="1" className="max-sm:hidden">
        <text x="36" y="56">LOBBY / RECEPTION</text>
        <text x="276" y="56">CONFERENCE</text>
        <text x="456" y="56">OFFICES</text>
        <text x="36" y="234">CORRIDOR</text>
        <text x="36" y="286">BREAKROOM</text>
        <text x="212" y="416">RR-1</text>
        <text x="272" y="416">RR-2</text>
        <text x="366" y="286">OPEN OFFICE</text>
      </g>
      <g fontSize="13" fontWeight="500" textAnchor="middle">
        {callouts.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="14" fill="#2348c9" />
            <text x={cx} y={cy + 5} fill="#fff">
              {i + 1}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** FIG. 2 — a typical residence. */
export function UnitPlan({ className }: { className?: string }) {
  const rooms: [string, number, number][] = [
    ["LIVING", 40, 52],
    ["KITCHEN", 340, 52],
    ["BATH", 350, 254],
    ["ENTRY", 458, 200],
    ["BEDROOM 1", 40, 312],
    ["BEDROOM 2", 340, 312],
  ];
  return (
    <svg
      viewBox="0 0 560 480"
      role="img"
      aria-label="Illustrative floor plan of a typical residence: living room, kitchen, bath, entry and two bedrooms"
      className={className}
    >
      <g fill="none" stroke="#12161c" strokeWidth="8">
        <rect x="20" y="20" width="520" height="440" />
        <path d="M320 20v150M320 210v70M20 280h150M210 280h330M320 280v180M440 170v110M320 170h120" />
      </g>
      <g stroke="#2348c9" strokeWidth="8">
        <path d="M70 20h140M380 20h110M70 460h120M380 460h110M20 330v80" />
      </g>
      <g fill="none" stroke="#2348c9" strokeWidth="1.5" strokeDasharray="3 3">
        <path d="M170 280a40 40 0 0 1 40-40M320 170a40 40 0 0 1 40 40M440 280a40 40 0 0 0 40 -40" />
      </g>
      <g fontSize="13" fill="#5b6573" style={{ fontFamily: MONO }} className="max-sm:hidden">
        {rooms.map(([label, x, y]) => (
          <text key={label} x={x} y={y}>
            {label}
          </text>
        ))}
      </g>
    </svg>
  );
}
