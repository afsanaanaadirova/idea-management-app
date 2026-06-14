import { TreeModel } from "./tree.type";
import { TreeNode } from "./treeNode";
import TreeViewVM from "./treeView.vm";

export const TreeView = <T extends TreeModel<T>>({
  data,
  targetExpandedIds = ["0"],
  onClick,
  render,
}: {
  data: T | T[];
  targetExpandedIds?: string[];
  onClick?: (id: string) => void;
  render: (node: T) => React.ReactNode;
}) => {
  const {treeData,active,ancestorIds,expandedIds,toggleExpand } = TreeViewVM({data,targetExpandedIds,onClick})


  return (
    <div className="flex flex-col gap-y-3 flex-1 pr-2.5">
      {treeData.map((node) => (
        <TreeNode
          key={node.id}
          active={active}
          ancestorIds={ancestorIds}
          node={node}
          expandedIds={expandedIds}
          onToggleExpand={toggleExpand}
          isRoot={true}
          render={render}
        />
      ))}
    </div>
  );
};
