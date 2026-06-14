import { TreeModel } from "./tree.type";

export function getAncestorIds<T extends TreeModel<T>>(
  data: T[],
  targetIds: string[]
): string[] {
  const allAncestors = new Set<string>();

  // Depth-First Search Algorithm 
  const findPath = (
    nodes: T[],
    id: string,
    path: string[] = []
  ): string[] | null => {
    for (const node of nodes) {
      const newPath = [...path, node.id];
      if (node.id === id) return newPath;
      if (node.children) {
        const result = findPath(node.children, id, newPath);
        if (result) return result;
      }
    }
    return null;
  };

  targetIds.forEach((targetId) => {
    const path = findPath(data, targetId);
    if (path) path.forEach((ancestorId) => allAncestors.add(ancestorId));
  });

  return Array.from(allAncestors);
}

export function findChildNodes<T extends TreeModel<T>>(
  data: T[],
  parentId: string
): T[] {
  for (const node of data) {
    if (node.id === parentId) return node.children || [];
    if (node.children) {
      const foundChildren = findChildNodes(node.children, parentId);
      if (foundChildren.length > 0) return foundChildren;
    }
  }
  return [];
}
