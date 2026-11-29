// A stacked tiffin box, shared by the illustrations.
// (x, y) is the bottom centre. Colours come from styles/illustrations.css.
export default function TiffinBox({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="art-tiffin__handle" d="M-8 -32 C-8 -45 8 -45 8 -32" />
      <rect className="art-tiffin__tier" x="-14" y="-11" width="28" height="11" rx="3.5" />
      <rect className="art-tiffin__tier art-tiffin__tier--mid" x="-14" y="-22" width="28" height="11" rx="3.5" />
      <rect className="art-tiffin__tier" x="-14" y="-33" width="28" height="11" rx="3.5" />
      <rect className="art-tiffin__clip" x="-2" y="-33" width="4" height="33" rx="2" />
    </g>
  );
}
