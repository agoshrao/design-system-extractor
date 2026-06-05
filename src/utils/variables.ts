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

async function getOrCreateCollection():
  Promise<VariableCollection> {

  const collections =
    await figma.variables
      .getLocalVariableCollectionsAsync();

  const existing =
    collections.find(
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

async function createOrUpdateVariable(
  collection: VariableCollection,
  modeId: string,
  name: string,
  type: VariableResolvedDataType,
  value: VariableValue
): Promise<boolean> {

  const variables =
    await figma.variables
      .getLocalVariablesAsync(type);

  const existing =
    variables.find(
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

export async function createVariables(
  tokens: DesignTokenResult
): Promise<VariableCreationResult> {

  const collection =
    await getOrCreateCollection();

  const modeId =
    collection.modes[0].modeId;

  let variableCount = 0;

  for (const token of tokens.colors) {

    const created =
      await createOrUpdateVariable(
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

  for (const token of tokens.spacing) {

    const created =
      await createOrUpdateVariable(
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

  for (const token of tokens.typography) {

    const familyCreated =
      await createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontFamily`,
        "STRING",
        token.fontFamily
      );

    const styleCreated =
      await createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontStyle`,
        "STRING",
        token.fontStyle
      );

    const sizeCreated =
      await createOrUpdateVariable(
        collection,
        modeId,
        `${token.name}/fontSize`,
        "FLOAT",
        token.fontSize
      );

    if (familyCreated) variableCount++;
    if (styleCreated) variableCount++;
    if (sizeCreated) variableCount++;
  }

  return {
    createdCollections: 0,
    createdVariables:
      variableCount
  };
}