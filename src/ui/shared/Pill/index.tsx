import { cn } from "@/app/utils/cn";
import { ReactNode } from "react";

type PillType = {
  children: ReactNode;
  className?: string;
};

export const Pill = ({ children, className }: PillType) => {
  return (
    <div
      className={cn(
        `rounded-md px-4 py-1 flex justify-center items-center text-12px700 whitespace-nowrap w-auto`,
        className
      )}
    >
      {children}
    </div>
  );
};
