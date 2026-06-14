import { useRef, useState, useEffect } from "react";
import { TreeModel } from "./tree.type";

const TreeNodeVM = <T extends TreeModel<T>>({
    node,
    ancestorIds,
    expandedIds,
}: {
    node: T;
    ancestorIds: string[];
    expandedIds: Set<string>;
}) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = hasChildren && expandedIds.has(node.id);
    const isPath = ancestorIds.includes(node.id);

    const contentRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<number | "auto">(0);

    useEffect(() => {
        if (contentRef.current) {
            if (isExpanded) {
                const scrollHeight = contentRef.current.scrollHeight;
                setHeight(scrollHeight);
                const timeout = setTimeout(() => setHeight("auto"), 300);
                return () => clearTimeout(timeout);
            }
        }
    }, [isExpanded]);
    return { height, isPath, hasChildren, isExpanded, contentRef };
};

export default TreeNodeVM;
