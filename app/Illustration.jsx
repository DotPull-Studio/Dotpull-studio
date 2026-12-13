export default function Illustration() {
  return (
    <svg className="art" viewBox="0 0 640 590" aria-hidden="true">
      <defs>
        <pattern
          id="grid"
          width="100"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L100 56M100 0L0 56"
            stroke="#a4bdef"
            strokeWidth=".75"
            fill="none"
          />
        </pattern>
        <radialGradient id="fade">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="mask">
          <ellipse cx="320" cy="295" rx="420" ry="335" fill="url(#fade)" />
        </mask>
        <linearGradient id="edge">
          <stop stopColor="#1141be" />
          <stop offset=".04" stopColor="#2264fa" />
          <stop offset=".45" stopColor="#0734ba" />
          <stop offset=".5" stopColor="#144be3" />
          <stop offset=".54" stopColor="#032fa6" />
          <stop offset=".96" stopColor="#002890" />
          <stop offset="1" stopColor="#1459e6" />
        </linearGradient>
        <linearGradient id="top" x2=".35" y2="1">
          <stop stopColor="#67acff" />
          <stop offset=".44" stopColor="#146aff" />
          <stop offset="1" stopColor="#123dd8" />
        </linearGradient>
        <linearGradient id="glass">
          <stop stopColor="#80afff" />
          <stop offset=".05" stopColor="#ebf8ff" />
          <stop offset=".43" stopColor="#93baff" />
          <stop offset=".5" stopColor="#e6f5ff" />
          <stop offset=".56" stopColor="#8eb9ff" />
          <stop offset=".96" stopColor="#5a90f4" />
          <stop offset="1" stopColor="#dbeeff" />
        </linearGradient>
        <linearGradient id="ice" x2=".6" y2="1">
          <stop stopColor="#ecf8ff" />
          <stop offset=".66" stopColor="#8dbaff" stopOpacity=".85" />
          <stop offset="1" stopColor="#f6fbff" />
        </linearGradient>
        <filter id="blur" x="-50%" y="-70%" width="200%" height="250%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <path
          id="face"
          d="M-199 -16L-32 -110Q0 -127 32 -110L199 -16Q227 0 199 16L32 110Q0 127 -32 110L-199 16Q-227 0 -199 -16Z"
        />
        <path
          id="rim"
          d="M-213 0L-213 20Q-213 29 -199 36L-32 130Q0 147 32 130L199 36Q213 29 213 20V0Z"
        />
        <g id="layer">
          <use href="#rim" fill="url(#glass)" stroke="#77a6f3" />
          <use href="#face" fill="url(#ice)" stroke="#98c4ff" />
          <use
            href="#face"
            transform="scale(.985)"
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
        </g>
        <g id="node">
          <circle r="8" fill="#bdd8ff" />
          <circle r="5" fill="#2563eb" stroke="white" strokeWidth="2" />
        </g>
      </defs>
      <rect width="640" height="590" mask="url(#mask)" fill="url(#grid)" />
      <path
        d="M48 154L575 449M65 465L590 171M320 45V544"
        stroke="#609afb"
        strokeDasharray="4 5"
      />
      <use href="#node" x="48" y="154" />
      <use href="#node" x="575" y="449" />
      <use href="#node" x="65" y="465" />
      <use href="#node" x="590" y="171" />
      <g transform="translate(320 386)">
        <use
          href="#face"
          y="40"
          fill="#3972dc"
          opacity=".34"
          filter="url(#blur)"
        />
        <use href="#layer" />
        <use
          href="#face"
          y="-30"
          fill="#215bdd"
          opacity=".55"
          filter="url(#blur)"
        />
        <use href="#layer" y="-94" />
        <use
          href="#face"
          y="-121"
          fill="#1048cf"
          opacity=".66"
          filter="url(#blur)"
        />
        <g transform="translate(0 -190)">
          <use href="#rim" fill="url(#edge)" />
          <use
            href="#face"
            fill="url(#top)"
            stroke="#78bfff"
            strokeWidth="1.5"
          />
          <image
            href="/white.png"
            width="228"
            height="228"
            x="-114"
            y="-114"
            transform="matrix(.78 -.44 .78 .44 0 0)"
          />
        </g>
      </g>
    </svg>
  );
}
