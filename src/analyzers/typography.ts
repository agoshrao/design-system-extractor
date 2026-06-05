import {
  getSelectedOrAllNodes,
  isTextNode
} from "../utils/nodes";

export interface TypographyUsage {
  fontFamily: string;
  fontStyle: string;
  fontSize: number;
  lineHeight: string;
  count: number;
}

export interface TypographyAnalysisResult {
  totalStyles: number;
  styles: TypographyUsage[];
}

export function analyzeTypography(): TypographyAnalysisResult {
  const nodes = getSelectedOrAllNodes();

  const styleMap = new Map<string, TypographyUsage>();

  for (const node of nodes) {
    if (!isTextNode(node)) {
      continue;
    }

    if (node.fontName === figma.mixed) {
      continue;
    }

    if (typeof node.fontSize !== "number") {
      continue;
    }

    const fontName = node.fontName;

    let lineHeight = "AUTO";

    if (
      node.lineHeight !== figma.mixed &&
      node.lineHeight.unit !== "AUTO"
    ) {
      lineHeight = String(
        node.lineHeight.value
      );
    }

    const key = [
      fontName.family,
      fontName.style,
      node.fontSize,
      lineHeight
    ].join("|");

    const existing = styleMap.get(key);

    if (existing) {
      existing.count += 1;
      continue;
    }

    styleMap.set(key, {
      fontFamily: fontName.family,
      fontStyle: fontName.style,
      fontSize: node.fontSize,
      lineHeight,
      count: 1
    });
  }

  const styles = Array.from(
    styleMap.values()
  ).sort((a, b) => b.count - a.count);

  return {
    totalStyles: styles.length,
    styles
  };
}