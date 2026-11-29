import TiffinBox from './TiffinBox';

// Small still drawings for empty states and the "How it works" steps.
// Colours are theme tokens (see styles/illustrations.css), so both themes work.
const DRAWINGS = {
  map: (
    <>
      <path className="art-paper" d="M20 24 L46 15 L74 24 L100 15 V69 L74 78 L46 69 L20 78 Z" />
      <path className="art-fold" d="M46 15 V69 M74 24 V78" />
      <path className="art-route" d="M30 62 C42 42 52 66 62 49 S76 40 86 36" />
      <circle className="art-dot" cx="30" cy="62" r="4" />
      <path className="art-pin" d="M86 38 C77 28 77 15 86 15 S95 28 86 38 Z" />
      <circle className="art-pin__hole" cx="86" cy="22" r="3.2" />
    </>
  ),
  tiffin: (
    <>
      <path className="art-steam" d="M31 47 q-6 -6 0 -12 t0 -12 M89 47 q-6 -6 0 -12 t0 -12" />
      <TiffinBox x={60} y={78} scale={1.45} />
    </>
  ),
  user: (
    <>
      <path className="art-shirt" d="M30 80 C30 58 42 50 55 50 S80 58 80 80 Z" />
      <circle className="art-face" cx="55" cy="35" r="14" />
      <path className="art-cap" d="M39 31 Q54 7 73 29 Q57 24 39 31 Z" />
      <path className="art-smile" d="M50 39 q5 5 10 0" />
      <TiffinBox x={90} y={80} scale={0.8} />
    </>
  ),
  route: (
    <>
      <path className="art-route art-route--long" d="M24 68 C34 30 56 84 66 54 S82 20 96 28" />
      <path className="art-house" d="M12 70 L24 59 L36 70 V80 H12 Z" />
      <circle className="art-dot" cx="55" cy="63" r="4" />
      <circle className="art-dot" cx="76" cy="40" r="4" />
      <path className="art-pole" d="M96 32 V9" />
      <path className="art-flag" d="M96 9 H113 L108 15 L113 21 H96 Z" />
    </>
  ),
  history: (
    <>
      <rect className="art-paper" x="26" y="14" width="52" height="66" rx="7" />
      <rect className="art-clipboard" x="40" y="9" width="24" height="10" rx="4" />
      <path className="art-fold" d="M36 33 H68 M36 45 H68 M36 57 H54" />
      <circle className="art-clock" cx="82" cy="60" r="18" />
      <path className="art-clock__hands" d="M82 50 V60 L90 65" />
    </>
  ),
};

export const hasSpotArt = (name) => Boolean(DRAWINGS[name]);

export default function SpotArt({ name }) {
  return (
    <svg className="spot-art" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      <ellipse className="art-blob" cx="60" cy="48" rx="56" ry="40" />
      {DRAWINGS[name]}
    </svg>
  );
}
