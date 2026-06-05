export function getAllSceneNodes(): SceneNode[] {
  const nodes: SceneNode[] = [];

  function traverse(node: BaseNode): void {
    if ("children" in node) {
      for (const child of node.children) {
        nodes.push(child as SceneNode);
        traverse(child);
      }
    }
  }

  for (const page of figma.root.children) {
    traverse(page);
  }

  return nodes;
}

export function getSelectedOrAllNodes(): SceneNode[] {
  const selection = figma.currentPage.selection;

  if (selection.length > 0) {
    return [...selection];
  }

  return getAllSceneNodes();
}

export function isTextNode(
  node: SceneNode
): node is TextNode {
  return node.type === "TEXT";
}

export function isComponentNode(
  node: SceneNode
): node is ComponentNode {
  return node.type === "COMPONENT";
}

export function isComponentSetNode(
  node: SceneNode
): node is ComponentSetNode {
  return node.type === "COMPONENT_SET";
}

export function hasChildren(
  node: SceneNode
): node is SceneNode & ChildrenMixin {
  return "children" in node;
}

export function getNodeDepth(
  node: SceneNode
): number {
  let depth = 0;
  let current: BaseNode | null = node;

  while (
    current &&
    current.parent &&
    current.parent.type !== "PAGE"
  ) {
    depth++;
    current = current.parent;
  }

  return depth;
}