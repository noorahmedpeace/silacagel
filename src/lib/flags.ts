/** The round picture that stands for each export market. Regions without a flag
 *  of their own use our bead globe. */
const RASTER = new Set(["saudi-arabia", "africa", "world"]);
const SAME_AS: Record<string, string> = { europe: "eu", "fob-karachi": "pakistan" };

export function flagFor(marketSlug: string): string {
  const name = SAME_AS[marketSlug] ?? marketSlug;
  return `/flags/${name}.${RASTER.has(name) ? "webp" : "svg"}`;
}
