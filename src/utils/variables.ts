import {
  DesignTokenResult
} from "../analyzers/designTokens";

export interface VariableCreationResult {
  createdCollections: number;
  createdVariables: number;
}

function hexToRgb(
  hex: string
): RGBA {
  const normalized =
    hex.replace("#", "");

  const r = parseInt(
    normalized.substring(0, 2),
    16
  );

  const g = parseInt(
    normalized.substring(2, 4),
    16
  );

  const b = parseInt(
    normalized.substring(4, 6),
    16
  );

  return {
    r: r / 255,
    g: g / 255,
    b: b / 255,
    a: 1
  };
}

function getOrCreateCollection():
  VariableCollection {
  const existing =
    figma.variables
      .getLocalVariableCollections()
      .find(
        (collection) =>
          collection.name ===
          "Design System Extractor"
      );

  if (existing) {
    return existing;
  }

  return figma.variables
    .createVariableCollection(
      "Design System Extractor"
    );
}

function createOrUpdateVariable(
  collection: VariableCollection,
  modeId: string,
  name: string,
  type: VariableResolvedDataType,
  value: VariableValue
): boolean {
  const existing =
    figma.variables
      .getLocalVariables(type)
      .find(
        (variable) =>
          variable.name === name
      );

  if (existing) {
    existing.setValueForMode(
      modeId,
      value
    );

    return false;
  }

  const variable =
    figma.variables.createVariable(
      name,
      collection,
      type
    );

  variable.setValueForMode(
    modeId,
    value
  );

  return true;
}

export function createVariables(
  tokens: DesignTokenResult
): VariableCreationResult {
  const collection =
    getOrCreateCollection();

  const modeId =
    collection.modes[0].modeId;

  let variableCount = 0;

  // Colors
  for (const token of tokens.colors) {
    const created =
      createOrUpdateVariable(
        collection,
        modeId,
        token.name,
        "COLOR",
        hexToRgb(token.value)
      );

    if (created) {
      variableCount++;
    }
  }

  // Spacing
  for (const token of tokens.spacing) {
    const created =
      createOrUpdateVariable(
        collection,
        modeId,
        token.name,
        "FLOAT",
        token.value
      );

    if (created) {
      variableCount++;
    }
  }

  // Typography
  for (const token of tokens.typography) {
    const familyCreated =
      createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontFamily`,
        "STRING",
        token.fontFamily
      );

    const styleCreated =
      createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontStyle`,
        "STRING",
        token.fontStyle
      );

    const sizeCreated =
      createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontSize`,
        "FLOAT",
        token.fontSize
      );

    if (familyCreated) {
      variableCount++;
    }

    if (styleCreated) {
      variableCount++;
    }

    if (sizeCreated) {
      variableCount++;
    }
  }

  return {
    createdCollections: 0,
    createdVariables:
      variableCount
  };
}