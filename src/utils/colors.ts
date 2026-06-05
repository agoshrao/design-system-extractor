export interface RGBColor {
  r: number;
  g: number;
  b: number;
}

export interface ColorUsage {
  hex: string;
  count: number;
}

export function rgbToHex(color: RGBColor): string {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);

  return (
    "#" +
    [r, g, b]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function isSolidPaint(
  paint: Paint
): paint is SolidPaint {
  return paint.type === "SOLID";
}

export function extractSolidFillColors(
  node: SceneNode
): string[] {
  if (!("fills" in node)) {
    return [];
  }

  const fills = node.fills;

  if (!Array.isArray(fills)) {
    return [];
  }

  const colors: string[] = [];

  for (const fill of fills) {
    if (!fill.visible) {
      continue;
    }

    if (isSolidPaint(fill)) {
      colors.push(
        rgbToHex({
          r: fill.color.r,
          g: fill.color.g,
          b: fill.color.b
        })
      );
    }
  }

  return colors;
}

export function extractSolidStrokeColors(
  node: SceneNode
): string[] {
  if (!("strokes" in node)) {
    return [];
  }

  const strokes = node.strokes;

  if (!Array.isArray(strokes)) {
    return [];
  }

  const colors: string[] = [];

  for (const stroke of strokes) {
    if (!stroke.visible) {
      continue;
    }

    if (isSolidPaint(stroke)) {
      colors.push(
        rgbToHex({
          r: stroke.color.r,
          g: stroke.color.g,
          b: stroke.color.b
        })
      );
    }
  }

  return colors;
}

export function countColors(
  colors: string[]
): ColorUsage[] {
  const map = new Map<string, number>();

  for (const color of colors) {
    map.set(color, (map.get(color) || 0) + 1);
  }

  return Array.from(map.entries())
    .map(([hex, count]) => ({
      hex,
      count
    }))
    .sort((a, b) => b.count - a.count);
}