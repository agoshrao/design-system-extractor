import {
  countColors,
  extractSolidFillColors,
  extractSolidStrokeColors,
  ColorUsage
} from "../utils/colors";

import {
  getSelectedOrAllNodes
} from "../utils/nodes";

export interface ColorAnalysisResult {
  totalColors: number;
  colors: ColorUsage[];
}

export function analyzeColors(): ColorAnalysisResult {
  const nodes = getSelectedOrAllNodes();

  const discoveredColors: string[] = [];

  for (const node of nodes) {
    if ("fills" in node) {
      discoveredColors.push(
        ...extractSolidFillColors(node)
      );
    }

    if ("strokes" in node) {
      discoveredColors.push(
        ...extractSolidStrokeColors(node)
      );
    }
  }

  const colors = countColors(
    discoveredColors
  );

  return {
    totalColors: colors.length,
    colors
  };
}