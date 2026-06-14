import { cn } from "@/app/utils/cn";
import { ChevronDown } from "@/data/assets/vectors";
import { TreeModel, TreeNodeProps } from "./tree.type";
import TreeNodeVM from "./treeNode.vm";

export const TreeNode = <T extends TreeModel<T>>({
  active,
  ancestorIds = [],
  node,
  className = "",
  expandedIds,
  onToggleExpand,
  isRoot = false,
  render,
}: TreeNodeProps<T>) => {
  const { height, isPath, hasChildren, isExpanded, contentRef } = TreeNodeVM({ node, ancestorIds, expandedIds })

  return (
    <div
      className={cn(
        "relative flex flex-col gap-y-3 select-none",
        !isRoot && "pl-3",
        className
      )}
    >
      <div
        data-active={active === node.id ? "true" : "false"}
        className={cn(
          "tree-button relative bg-white px-3 py-4 flex items-center border justify-between gap-x-4 rounded-2xl cursor-pointer hover:bg-primary-50 group transition-colors",
          !isRoot && [
            "after:absolute after:bottom-1/2 after:-left-5 after:h-[800px] after:w-3 after:border-l-2 after:border-b-2 after:rounded-bl-md",
            isPath ? "z-20 after:border-primary-500" : "after:border-gray-300",
          ],
          active === node.id
            ? "border-blue-600 bg-primary-50"
            : "border-gray-300"
        )}
        onClick={() => onToggleExpand(node.id, !!hasChildren)}
      >
        {render(node)}
        {hasChildren && (
          <ChevronDown
            className={cn(
              "shrink-0 size-6 transition-transform duration-300",
              isExpanded ? "rotate-180" : "rotate-0"
            )}
          />
        )}
      </div>

      {isExpanded && hasChildren && (
        <div
          ref={contentRef}
          style={{
            maxHeight: height === "auto" ? undefined : `${height}px`,
            overflow: "hidden",
          }}
          className="tree-content pl-4 flex flex-col gap-y-3 transition-[max-height] duration-300 ease-in-out"
        >
          {node.children!.map((child) => (
            <TreeNode
              key={child.id}
              active={active}
              ancestorIds={ancestorIds}
              node={child}
              expandedIds={expandedIds}
              onToggleExpand={onToggleExpand}
              render={render}
            />
          ))}
        </div>
      )}
    </div>
  );
};
