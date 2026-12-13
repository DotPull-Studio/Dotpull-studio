// The two strokes follow the supplied 400 px DotPull monogram.
const strokes = [
  "M79 83H212C358 83 358 302 212 302H161V250H210C289 250 289 129 210 129H79Z",
  "M79 162H211C242 162 242 209 211 209H133V272C133 298 114 317 92 317H79Z",
];

export default function Illustration() {
  return (
    <svg className="art" viewBox="0 0 540 485" aria-hidden="true">
      <defs>
        <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
          <circle cx="8.5" cy="8.5" r="0.95" fill="#9bb6ec" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".6" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="field">
          <ellipse cx="270" cy="243" rx="275" ry="240" fill="url(#fade)" />
        </mask>
        <linearGradient id="cobalt" x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#082d91" />
          <stop offset=".55" stopColor="#114cdc" />
          <stop offset="1" stopColor="#147aff" />
        </linearGradient>
        <g id="monogram">
          {strokes.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </defs>
      <rect width="540" height="485" fill="url(#dots)" mask="url(#field)" />
      <g transform="translate(-2 -29) scale(1.18)" strokeLinejoin="round">
        {Array.from({ length: 16 }, (_, i) => 16 - i).map((n) => (
          <use
            key={n}
            href="#monogram"
            x={n * 3.6}
            y={n * 3.6}
            fill="white"
            stroke="#1d4ed8"
            strokeWidth="1.1"
          />
        ))}
        <use href="#monogram" fill="url(#cobalt)" />
      </g>
    </svg>
  );
}
