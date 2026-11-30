// Photos of what's in the shop (data/finds.json).
import data from "@/data/finds.json";

export type Find = { src: string; width: number; height: number; caption: string; alt: string };

export const finds: Find[] = data.finds;

/** The four that open Home, seen through the glass. */
export const homeFinds: Find[] = [
  "/photos/cabin-corner-antlers.webp",
  "/photos/decoys-and-cubbies.webp",
  "/photos/vintage-tv-cabinet.webp",
  "/photos/enamelware-and-picnic-basket.webp",
].map((src) => finds.find((f) => f.src === src)!);
