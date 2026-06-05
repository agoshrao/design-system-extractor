import {
  DesignTokenResult
} from "../analyzers/designTokens";

export function createCssExport(
  tokens: DesignTokenResult
): string {
  const lines: string[] = [];

  lines.push(":root {");

  for (const token of tokens.colors) {
    const variableName =
      token.name
        .replaceAll("/", "-");

    lines.push(
      `  --${variableName}: ${token.value};`
    );
  }

  if (tokens.colors.length > 0) {
    lines.push("");
  }

  for (const token of tokens.spacing) {
    const variableName =
      token.name
        .replaceAll("/", "-");

    lines.push(
      `  --${variableName}: ${token.value}px;`
    );
  }

  lines.push("}");

  return lines.join("\n");
}