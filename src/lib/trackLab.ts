// Small, dependency-free versions of the methods taught in the project tracks.
export type Point = { x: number; y: number };

const distance = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

export function nearest(point: Point, centers: Point[]): number {
  let best = 0;
  centers.forEach((center, i) => { if (distance(point, center) < distance(point, centers[best])) best = i; });
  return best;
}

/** One k-means round: assign every point, then move each center to its group's average. */
export function kMeansStep(points: Point[], centers: Point[]): Point[] {
  return centers.map((center, i) => {
    const group = points.filter(point => nearest(point, centers) === i);
    if (!group.length) return center;
    return {
      x: group.reduce((sum, p) => sum + p.x, 0) / group.length,
      y: group.reduce((sum, p) => sum + p.y, 0) / group.length,
    };
  });
}

/** Average squared distance from each point to its center. Lower means tighter groups. */
export function spread(points: Point[], centers: Point[]): number {
  if (!points.length) return 0;
  return points.reduce((sum, p) => sum + distance(p, centers[nearest(p, centers)]), 0) / points.length;
}

/** Ordinary least squares. Null when a line is not defined. */
export function fitLine(points: Point[]): { slope: number; intercept: number; r2: number } | null {
  const n = points.length;
  if (n < 2) return null;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  const sxx = points.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const syy = points.reduce((s, p) => s + (p.y - my) ** 2, 0);
  const sxy = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  return { slope, intercept: my - slope * mx, r2: syy === 0 ? 1 : (sxy * sxy) / (sxx * syy) };
}

export const words = (text: string) => text.toLowerCase().match(/[a-z0-9']+/g) ?? [];

/** Which words follow `current` in the text, most frequent first. */
export function nextWords(text: string, current: string): { word: string; chance: number }[] {
  const tokens = words(text);
  const counts = new Map<string, number>();
  tokens.forEach((token, i) => {
    if (token === current && i + 1 < tokens.length) counts.set(tokens[i + 1], (counts.get(tokens[i + 1]) ?? 0) + 1);
  });
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return [...counts].map(([word, count]) => ({ word, chance: count / total }))
    .sort((a, b) => b.chance - a.chance || a.word.localeCompare(b.word));
}
