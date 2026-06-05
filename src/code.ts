import { analyzeColors } from "./analyzers/colors";
import { analyzeTypography } from "./analyzers/typography";
import { analyzeSpacing } from "./analyzers/spacing";
import { analyzeComponents } from "./analyzers/components";

import {
  generateDesignTokens
} from "./analyzers/designTokens";

import {
  createTokenExport
} from "./utils/jsonExport";

import {
  createCssExport
} from "./utils/cssExport";

import {
  createVariables
} from "./utils/variables";

figma.showUI(__html__, {
  width: 900,
  height: 700
});

function runAnalysis(): void {
  const colors =
    analyzeColors();

  const typography =
    analyzeTypography();

  const spacing =
    analyzeSpacing();

  const components =
    analyzeComponents();

  const designTokens =
    generateDesignTokens();

  figma.ui.postMessage({
    type: "analysis-results",
    payload: {
      colors,
      typography,
      spacing,
      components,
      designTokens
    }
  });
}

runAnalysis();

figma.on(
  "selectionchange",
  () => {
    runAnalysis();
  }
);

figma.ui.onmessage = async (
  message
) => {
  if (
    !message ||
    !message.type
  ) {
    return;
  }

  switch (
    message.type
  ) {
    case "refresh":
      runAnalysis();
      break;

    case "export-json": {
      const tokens =
        generateDesignTokens();

      const json =
        createTokenExport(
          tokens
        );

      figma.ui.postMessage({
        type: "json-export",
        payload: json
      });

      break;
    }

    case "export-css": {
      const tokens =
        generateDesignTokens();

      const css =
        createCssExport(
          tokens
        );

      figma.ui.postMessage({
        type: "css-export",
        payload: css
      });

      break;
    }

    case "create-variables": {
      try {
        const tokens =
          generateDesignTokens();

        const result =
          await createVariables(
            tokens
          );

        figma.notify(
          `Created ${result.createdVariables} variables`
        );
      } catch (error) {
        console.error(
          error
        );

        figma.notify(
          "Failed to create variables"
        );
      }

      break;
    }

    case "close":
      figma.closePlugin();
      break;
  }
};