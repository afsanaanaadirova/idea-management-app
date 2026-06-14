import { PropsWithChildren } from "react";

export type PillType = PropsWithChildren<{
  children: React.ReactNode,
  className?: string;
  appealStatus?: number
  statusColor?: string
}>;
