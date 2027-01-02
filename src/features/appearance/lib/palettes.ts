/**
 * Colour themes. Each one recolours the accent and tints the surfaces, in both
 * light and dark; the colours themselves live in globals.css under
 * html[data-palette="…"], where the contrast test checks every pair.
 */
export const PALETTES = [
  { id: "teal", label: "Teal", note: "The original", hue: 200, chroma: 0.12 },
  { id: "ocean", label: "Ocean", note: "Deep, calm blue", hue: 250, chroma: 0.15 },
  { id: "violet", label: "Violet", note: "Soft purple", hue: 300, chroma: 0.17 },
  { id: "sakura", label: "Sakura", note: "Blossom pink", hue: 350, chroma: 0.16 },
  { id: "sunset", label: "Sunset", note: "Warm orange", hue: 45, chroma: 0.15 },
  { id: "forest", label: "Forest", note: "Quiet green", hue: 145, chroma: 0.13 },
  { id: "mocha", label: "Mocha", note: "Coffee brown", hue: 65, chroma: 0.07 },
  { id: "graphite", label: "Graphite", note: "No colour, no noise", hue: 0, chroma: 0 },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];

export const DEFAULT_PALETTE: PaletteId = "teal";
export const PALETTE_STORAGE_KEY = "tf_palette";

export function isPaletteId(value: unknown): value is PaletteId {
  return PALETTES.some((palette) => palette.id === value);
}

/** The default theme is free; the rest are Pro. The public demo unlocks all. */
export function canUsePalette(
  id: PaletteId,
  { demo, isPro }: { demo: boolean; isPro: boolean }
): boolean {
  return id === DEFAULT_PALETTE || demo || isPro;
}

/**
 * Runs in the page head before anything is painted, so a chosen theme never
 * flashes the default first.
 */
export const PALETTE_SCRIPT = `try{var p=localStorage.getItem("${PALETTE_STORAGE_KEY}");if(/^[a-z]+$/.test(p))document.documentElement.dataset.palette=p}catch(e){}`;
