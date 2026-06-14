import { useState } from "react";
import { findChildNodes, getAncestorIds } from "./tree.utils";
import { TreeModel } from "./tree.type";

const TreeViewVM = <T extends TreeModel<T>>({
  data,
  targetExpandedIds,
  onClick,
}: {
  data: T | T[];
  targetExpandedIds: string[];
  onClick: ((id: string) => void) | undefined;
}) => {
  const treeData = Array.isArray(data) ? data : [data];
  const initialExpandedIds = getAncestorIds(treeData, targetExpandedIds);
  const [active, setActive] = useState(
    targetExpandedIds[targetExpandedIds.length - 1]
  );
  const [expandedIds, setExpandedIds] = useState(new Set(initialExpandedIds));
  const ancestorIds = getAncestorIds(treeData, [active]);

  const toggleExpand = (id: string, hasChildren: boolean) => {
    setActive(id);
    onClick?.(id);
    setExpandedIds((prev) => {
      const newExpandedIds = new Set(prev);
      if (newExpandedIds.has(id)) {
        newExpandedIds.delete(id);
        if (hasChildren) removeDescendants(id, newExpandedIds);
      } else {
        newExpandedIds.add(id);
      }
      return newExpandedIds;
    });
  };

  //Breadth First Search traversal of a tree in javascript-(First In, First Out)
  const removeDescendants = (parentId: string, expandedSet: Set<string>) => {
    const queue = [parentId];
    while (queue.length) {
      const currentId = queue.shift();
      expandedSet.delete(currentId!);
      findChildNodes(treeData, currentId!).forEach((child) =>
        queue.push(child.id)
      );
    }
  };
  return { treeData, active, ancestorIds, expandedIds, toggleExpand };
};

export default TreeViewVM;
