import TiffinBox from './TiffinBox';

// Decorative story loop for the welcome banner: a dabbawala cycles from a home to the station,
// the train carries the tiffin on, and it arrives at the office.
// It is not a real route and uses no app data. Motion is CSS only (styles/illustrations.css).

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} -12)`}>
      <circle className="scene-wheel" r="11" />
      <path className="scene-wheel__spokes" d="M-11 0H11M0 -11V11" />
    </g>
  );
}

function Cyclist() {
  return (
    <g>
      <Wheel x={-18} />
      <Wheel x={18} />
      <path className="scene-bike" d="M-18 -12 L-6 -28 L11 -28 L0 -12 Z M11 -28 L18 -12 M11 -28 L13 -37 L19 -38 M-6 -28 L-8 -33" />
      <TiffinBox x={-24} y={-27} scale={0.55} />
      <path className="scene-rider__leg" d="M-7 -33 L3 -24 L0 -13" />
      <path className="scene-rider__body" d="M-7 -34 L1 -50" />
      <path className="scene-rider__arm" d="M0 -47 L14 -38" />
      <circle className="scene-rider__head" cx="4" cy="-58" r="7" />
      {/* the white cap dabbawalas are known for */}
      <path className="scene-rider__cap" d="M-4 -61 Q3 -73 13 -62 Z" />
    </g>
  );
}

function Train() {
  return (
    <g>
      <path className="scene-train__body" d="M0 -46 H68 Q92 -44 94 -20 V-10 H0 Z" />
      <rect className="scene-train__stripe" x="0" y="-21" width="94" height="5" />
      <rect className="scene-train__window" x="7" y="-39" width="18" height="14" rx="3" />
      <rect className="scene-train__window" x="31" y="-39" width="18" height="14" rx="3" />
      <path className="scene-train__window" d="M56 -39 H68 Q78 -37 82 -25 H56 Z" />
      <TiffinBox x={40} y={-27} scale={0.34} />
      <circle className="scene-train__wheel" cx="18" cy="-7" r="7" />
      <circle className="scene-train__wheel" cx="72" cy="-7" r="7" />
    </g>
  );
}

export default function DeliveryScene() {
  return (
    <div className="scene">
      <svg
        viewBox="0 0 520 220"
        role="img"
        aria-label="A dabbawala cycles from a home to a railway station, a train carries the tiffin, and it arrives at an office"
      >
        {/* sky */}
        <circle className="scene-sun" cx="362" cy="36" r="19" />
        <g className="scene-cloud">
          <path d="M128 46 q4 -16 21 -13 q8 -14 25 -6 q19 -1 17 19 z" />
        </g>
        <path className="scene-skyline" d="M0 178 V132 h26 v-18 h22 v34 h30 v-24 h20 v54 M300 178 v-50 h24 v18 h22 v-40 h26 v72 M486 178 v-58 h34 v58" />

        {/* ground and trail */}
        <path className="scene-ground" d="M0 178 H520" />
        <path className="scene-trail" d="M78 194 C150 214 190 180 258 194 S390 214 456 190" />

        {/* home */}
        <g>
          <rect className="scene-house" x="22" y="124" width="66" height="54" rx="3" />
          <path className="scene-roof" d="M14 128 L55 94 L96 128 Z" />
          <rect className="scene-door" x="46" y="147" width="18" height="31" rx="2" />
          <rect className="scene-pane" x="29" y="136" width="12" height="12" rx="2" />
          <rect className="scene-pane" x="70" y="136" width="10" height="12" rx="2" />
        </g>

        {/* station */}
        <g>
          <rect className="scene-station" x="208" y="112" width="94" height="66" rx="3" />
          <path className="scene-station__roof" d="M198 115 H312 L300 100 H210 Z" />
          <rect className="scene-station__sign" x="224" y="122" width="62" height="17" rx="4" />
          <text className="scene-sign-text" x="255" y="131" textAnchor="middle" dominantBaseline="central">
            STATION
          </text>
          <path className="scene-station__arch" d="M222 178 v-20 q8 -10 16 0 v20 M247 178 v-20 q8 -10 16 0 v20 M272 178 v-20 q8 -10 16 0 v20" />
        </g>

        {/* office */}
        <g>
          <rect className="scene-office" x="420" y="82" width="72" height="96" rx="4" />
          {[94, 114, 134].map((y) =>
            [430, 450, 470].map((x) => <rect key={`${x}-${y}`} className="scene-pane" x={x} y={y} width="12" height="12" rx="2" />),
          )}
          <rect className="scene-door" x="446" y="156" width="20" height="22" rx="2" />
        </g>

        {/* moving parts */}
        <g transform="translate(332 178)">
          <g className="scene-move scene-move--train">
            <Train />
          </g>
        </g>
        <g transform="translate(126 178)">
          <g className="scene-move scene-move--cycle">
            <Cyclist />
          </g>
        </g>

        {/* delivered */}
        <g transform="translate(456 68)">
          <g className="scene-delivered">
            <circle className="scene-delivered__bg" r="17" />
            <path className="scene-delivered__tick" d="M-7 0 L-2 6 L8 -6" />
          </g>
        </g>

        <g className="scene-labels" textAnchor="middle">
          <text x="55" y="214">Home</text>
          <text x="255" y="214">Station</text>
          <text x="456" y="214">Office</text>
        </g>
      </svg>
    </div>
  );
}
