// Their magnifying glass, the O in CURIOSITY on their sign, drawn clean to the
// cover's proportions: a ring centered at (44, 44), a glint inside on the left,
// and the handle out to the lower right.
//   mark   the weight in the wordmark
//   heavy  weighted to sit in a heavy headline (the "o" in "found!")
//   lens   a thinner ring to frame a photo (inner radius 34.5 of 100; see .lens-photo in globals.css)

type Weight = "mark" | "heavy" | "lens";

const W: Record<Weight, { ring: number; r: number; glint: number; neck: number; grip: number; glintPath: string }> = {
  mark: { ring: 10.5, r: 38, glint: 6.5, neck: 8, grip: 15, glintPath: "M22 50 A23 23 0 0 1 34 23" },
  heavy: { ring: 17, r: 36, glint: 7.5, neck: 19, grip: 19, glintPath: "M24 49 A21 21 0 0 1 35 27" },
  lens: { ring: 5.5, r: 37.25, glint: 0, neck: 6, grip: 12, glintPath: "" },
};

export default function Glass({ weight = "mark", className }: { weight?: Weight; className?: string }) {
  const w = W[weight];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="44" cy="44" r={w.r} fill="none" stroke="currentColor" strokeWidth={w.ring} />
      {w.glint ? <path d={w.glintPath} fill="none" stroke="currentColor" strokeWidth={w.glint} strokeLinecap="round" /> : null}
      <line x1="72" y1="72" x2="84" y2="84" stroke="currentColor" strokeWidth={w.neck} strokeLinecap="round" />
      <line x1="84" y1="84" x2="104" y2="104" stroke="currentColor" strokeWidth={w.grip} strokeLinecap="round" />
    </svg>
  );
}
