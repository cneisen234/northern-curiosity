// The sundown from their cover: a glowing sky with streaked clouds over three
// layers of hills. Drawn from a fixed seed, so the server and every visit get
// the same shapes. Used by components/Sundown.tsx.

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** One layer of soft hills across a 1440-wide box, closed down to the bottom. */
function ridge(seed: number, base: number, amp: number, peaks: number, height: number) {
  const r = rng(seed);
  let d = `M0 ${height + 4} L0 ${base}`;
  let px = 0;
  let py = base;
  for (let i = 1; i <= peaks; i++) {
    const x = (i * 1440) / peaks;
    const y = base - amp * (0.25 + r() * 0.75) * (i % 2 ? 1 : 0.35);
    const mid = px + (x - px) * 0.5;
    d += ` C${mid.toFixed(1)} ${py.toFixed(1)} ${mid.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    px = x;
    py = y;
  }
  return `${d} L1440 ${height + 4} Z`;
}

export type Streak = { cx: number; cy: number; rx: number; ry: number; light: boolean; opacity: number };

export type SundownKind = "horizon-wide" | "horizon-narrow" | "edge";

export function sundownShapes(seed: number, height: number, kind: SundownKind) {
  const r = rng(seed * 31);
  const top = height * (kind === "horizon-narrow" ? 0.42 : 0.3);
  const span = height - 70 - top;
  const count = kind === "horizon-wide" ? 34 : kind === "horizon-narrow" ? 26 : 20;
  const streaks: Streak[] = [];
  for (let i = 0; i < count; i++) {
    const light = i % 2 === 0;
    const cy = top + (light ? 0.3 + r() * 0.7 : r() * 0.8) * span;
    const w = 180 + r() * 560;
    const ry = 1.8 + r() * 3.4;
    const cx = r() * 1440;
    const opacity = light ? 0.45 + r() * 0.3 : 0.2 + r() * 0.18;
    streaks.push({ cx, cy, rx: w / 2, ry, light, opacity });
  }
  return {
    streaks,
    far: ridge(seed, height - 58, 34, 9, height),
    mid: ridge(seed + 7, height - 40, 30, 11, height),
    near: ridge(seed + 19, height - 24, 26, 13, height),
  };
}
