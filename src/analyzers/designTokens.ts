import { analyzeColors } from "./colors";
import { analyzeTypography } from "./typography";
import { analyzeSpacing } from "./spacing";

export interface DesignTokenResult {
  colors: {
    name: string;
    value: string;
  }[];

  typography: {
    name: string;
    fontFamily: string;
    fontStyle: string;
    fontSize: number;
    lineHeight: string;
  }[];

  spacing: {
    name: string;
    value: number;
  }[];
}

function getColorTokenName(
  hex: string
): string {
  const normalized =
    hex.toUpperCase();

  switch (normalized) {
    case "#FFFFFF":
      return "color/white";

    case "#000000":
      return "color/black";

    case "#FF0000":
    case "#FF1414":
      return "color/red";

    case "#0000FF":
    case "#1414FF":
      return "color/blue";

    case "#D9D9D9":
      return "color/gray-300";

    default:
      return (
        "color/" +
        normalized
          .replace("#", "")
          .toLowerCase()
      );
  }
}

function getTypographyTokenName(
  fontSize: number,
  fontStyle: string
): string {
  const style =
    fontStyle.toLowerCase();

  if (
    fontSize >= 32 &&
    style.includes("bold")
  ) {
    return "typography/heading-lg";
  }

  if (
    fontSize >= 24 &&
    style.includes("bold")
  ) {
    return "typography/heading-md";
  }

  if (fontSize >= 18) {
    return "typography/body-lg";
  }

  if (fontSize >= 16) {
    return "typography/body-md";
  }

  return "typography/body-sm";
}

function getSpacingTokenName(
  value: number
): string {
  return `space/${value}`;
}

export function generateDesignTokens(): DesignTokenResult {
  const colorAnalysis =
    analyzeColors();

  const typographyAnalysis =
    analyzeTypography();

  const spacingAnalysis =
    analyzeSpacing();

  const colorTokens =
    colorAnalysis.colors.map(
      (color) => ({
        name: getColorTokenName(
          color.hex
        ),
        value: color.hex
      })
    );

  const typographyTokens =
    typographyAnalysis.styles.map(
      (style) => ({
        name:
          getTypographyTokenName(
            style.fontSize,
            style.fontStyle
          ),
        fontFamily:
          style.fontFamily,
        fontStyle:
          style.fontStyle,
        fontSize:
          style.fontSize,
        lineHeight:
          style.lineHeight
      })
    );

  const spacingTokens =
    spacingAnalysis.spacing.map(
      (spacing) => ({
        name:
          getSpacingTokenName(
            spacing.value
          ),
        value: spacing.value
      })
    );

  return {
    colors: colorTokens,
    typography:
      typographyTokens,
    spacing:
      spacingTokens
  };
}