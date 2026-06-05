import {
  DesignTokenResult
} from "../analyzers/designTokens";

export interface ExportPayload {
  version: string;
  generatedAt: string;
  tokens: DesignTokenResult;
}

export function createTokenExport(
  tokens: DesignTokenResult
): string {
  const payload: ExportPayload = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    tokens
  };

  return JSON.stringify(
    payload,
    null,
    2
  );
}