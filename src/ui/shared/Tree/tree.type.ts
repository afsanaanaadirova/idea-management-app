import { ReactNode } from "react";
import type { ClassNameValue } from "tailwind-merge";

export type TreeModel<T> = {
  id: string;
  name: string;
  children?: T[];
};

export type TreeNodeProps<T extends TreeModel<T>> = {
  active: string;
  ancestorIds?: string[];
  node: T;
  className?: ClassNameValue;
  expandedIds: Set<string>;
  onToggleExpand: (id: string, hasChildren: boolean) => void;
  isRoot?: boolean;
  render: (node: T) => ReactNode;
};

