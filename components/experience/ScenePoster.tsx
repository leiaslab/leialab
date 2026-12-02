import { CUBE_PALETTE } from "./palette";

const tiles = Array.from({ length: 27 }, (_, index) => ({
  x: index % 3,
  y: Math.floor(index / 9),
  z: Math.floor(index / 3) % 3,
})).sort((a, b) => a.x + a.z - a.y - (b.x + b.z - b.y));

export default function ScenePoster() {
  return (
    <div className="scene-poster" aria-hidden="true">
      <div className="poster-orbit" />
      <svg className="poster-core" viewBox="0 0 600 600" fill="none">
        <defs>
          <linearGradient id="poster-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor={CUBE_PALETTE.pink} /><stop offset="1" stopColor={CUBE_PALETTE.magenta} /></linearGradient>
          <linearGradient id="poster-front" x1="0" y1="0" x2="1" y2="1"><stop stopColor={CUBE_PALETTE.pink} /><stop offset="1" stopColor={CUBE_PALETTE.fuchsia} /></linearGradient>
          <linearGradient id="poster-side" x1="0" y1="0" x2="1" y2="1"><stop stopColor={CUBE_PALETTE.electricViolet} /><stop offset="1" stopColor={CUBE_PALETTE.indigo} /></linearGradient>
          <radialGradient id="poster-aura"><stop stopColor={CUBE_PALETTE.fuchsia} stopOpacity=".25" /><stop offset="1" stopColor={CUBE_PALETTE.violet} stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="300" cy="310" r="280" fill="url(#poster-aura)" />
        <g stroke="#1b102d" strokeWidth="3" strokeLinejoin="round">
          {tiles.map(({ x, y, z }) => {
            const px = 300 + (x - z) * 52;
            const py = 260 + (x + z) * 26 - y * 58;
            return <g key={`${x}-${y}-${z}`} transform={`translate(${px} ${py})`}><path d="M0 0 48 24 0 48 -48 24Z" fill="url(#poster-top)" /><path d="M-48 24 0 48 0 102 -48 78Z" fill="url(#poster-front)" /><path d="M0 48 48 24 48 78 0 102Z" fill="url(#poster-side)" /></g>;
          })}
        </g>
      </svg>
      <div className="poster-code poster-code-one"><span>01 / leia.core</span><code>const idea = imaginar();<br />await construir(idea);</code></div>
      <div className="poster-code poster-code-two"><span>02 / intelligence</span><code>contexto → modelo<br />modelo → acción</code></div>
    </div>
  );
}
