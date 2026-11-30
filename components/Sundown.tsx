import { sundownShapes, type SundownKind } from "@/lib/sundown";

// The sundown from their cover: the low glow, streaked clouds and three layers
// of hills. Decoration only.
//   horizon  behind the hero. Two drawings: a stretched one for phones and a
//            true-proportion one for wide screens (it crops, never stretches).
//   edge     a short strip where the page drops into a dusk section.

function Drawing({ id, seed, width, height, kind, className, preserve }: {
  id: string;
  seed: number;
  width: number;
  height: number;
  kind: SundownKind;
  className: string;
  preserve: string;
}) {
  const s = sundownShapes(seed, height, kind);
  const fadeFrom = kind === "edge" ? 0.3 : 0.4;
  const fadeTo = kind === "edge" ? 0.4 : 0.55;
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={preserve} aria-hidden="true" focusable="false">
      <defs>
        {/* the sky rises out of the page with no hard top */}
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--glow)" stopOpacity="0" />
          <stop offset=".35" stopColor="var(--glow)" stopOpacity=".32" />
          <stop offset=".7" stopColor="var(--orange)" stopOpacity=".75" />
          <stop offset="1" stopColor="var(--ember)" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-5%" y="-200%" width="110%" height="500%">
          <feGaussianBlur stdDeviation="9 1.4" />
        </filter>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset={fadeFrom} stopColor="#fff" stopOpacity="0" />
          <stop offset={fadeTo} stopColor="#fff" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width={width} height={height} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-sky)`} />
      <g filter={`url(#${id}-blur)`} mask={`url(#${id}-mask)`}>
        {s.streaks.map((k, i) => (
          <ellipse
            key={i}
            cx={k.cx.toFixed(0)}
            cy={k.cy.toFixed(1)}
            rx={k.rx.toFixed(0)}
            ry={k.ry.toFixed(1)}
            fill={k.light ? "var(--glow-pale)" : "var(--dusk-rose)"}
            opacity={k.opacity.toFixed(2)}
          />
        ))}
      </g>
      <path d={s.far} fill="var(--orange)" opacity=".75" />
      <path d={s.mid} fill="var(--ember)" />
      <path d={s.near} fill="var(--dusk)" />
    </svg>
  );
}

export function Horizon({ id = "horizon", seed = 3 }: { id?: string; seed?: number }) {
  return (
    <>
      <Drawing id={`${id}-n`} seed={seed} width={1440} height={300} kind="horizon-narrow" className="sundown horizon-narrow" preserve="none" />
      <Drawing id={`${id}-w`} seed={seed} width={1440} height={620} kind="horizon-wide" className="sundown horizon-wide" preserve="xMidYMax slice" />
    </>
  );
}

export function SundownEdge({ id, seed }: { id: string; seed: number }) {
  return <Drawing id={id} seed={seed} width={1440} height={120} kind="edge" className="sundown sundown-edge" preserve="none" />;
}
