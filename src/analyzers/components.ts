import {
  getSelectedOrAllNodes,
  hasChildren,
  isComponentNode,
  isComponentSetNode
} from "../utils/nodes";

export interface ComponentCandidate {
  name: string;
  type: string;
  childCount: number;
}

export interface ComponentAnalysisResult {
  totalCandidates: number;
  candidates: ComponentCandidate[];
}

function isAutoLayoutNode(
  node: SceneNode
): boolean {
  return (
    "layoutMode" in node &&
    node.layoutMode !== "NONE"
  );
}

export function analyzeComponents(): ComponentAnalysisResult {
  const nodes = getSelectedOrAllNodes();

  const candidates: ComponentCandidate[] = [];

  for (const node of nodes) {
    if (isComponentNode(node)) {
      candidates.push({
        name: node.name,
        type: "Component",
        childCount: hasChildren(node)
          ? node.children.length
          : 0
      });

      continue;
    }

    if (isComponentSetNode(node)) {
      candidates.push({
        name: node.name,
        type: "Component Set",
        childCount: hasChildren(node)
          ? node.children.length
          : 0
      });

      continue;
    }

    if (!hasChildren(node)) {
      continue;
    }

    if (!isAutoLayoutNode(node)) {
      continue;
    }

    if (node.children.length < 2) {
      continue;
    }

    candidates.push({
      name: node.name,
      type: "Auto Layout Candidate",
      childCount: node.children.length
    });
  }

  candidates.sort(
    (a, b) => b.childCount - a.childCount
  );

  return {
    totalCandidates: candidates.length,
    candidates
  };
}