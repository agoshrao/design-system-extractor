import {
  getSelectedOrAllNodes
} from "../utils/nodes";

export interface SpacingUsage {
  value: number;
  count: number;
}

export interface SpacingAnalysisResult {
  totalSpacingValues: number;
  spacing: SpacingUsage[];
}

function addSpacingValue(
  spacingMap: Map<number, number>,
  value: number
): void {
  if (value <= 0) {
    return;
  }

  spacingMap.set(
    value,
    (spacingMap.get(value) || 0) + 1
  );
}

export function analyzeSpacing(): SpacingAnalysisResult {
  const nodes = getSelectedOrAllNodes();

  const spacingMap = new Map<number, number>();

  for (const node of nodes) {
    if ("itemSpacing" in node) {
      const value = node.itemSpacing;

      if (typeof value === "number") {
        addSpacingValue(
          spacingMap,
          value
        );
      }
    }

    if ("paddingTop" in node) {
      addSpacingValue(
        spacingMap,
        node.paddingTop
      );

      addSpacingValue(
        spacingMap,
        node.paddingRight
      );

      addSpacingValue(
        spacingMap,
        node.paddingBottom
      );

      addSpacingValue(
        spacingMap,
        node.paddingLeft
      );
    }
  }

  const spacing = Array.from(
    spacingMap.entries()
  )
    .map(([value, count]) => ({
      value,
      count
    }))
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }

      return a.value - b.value;
    });

  return {
    totalSpacingValues: spacing.length,
    spacing
  };
}