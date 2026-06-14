import { forwardRef, memo } from "react";
import { cn } from "@/app/utils/cn";
import type { TableRowProps } from "./table.type";


export const TR = memo(
    forwardRef<HTMLTableRowElement, TableRowProps>(({ children, className, ...props }, ref) => (
        <tr
            ref={ref}
            className={cn(
                "[&>th]:py-3 [&>th]:px-4 [&>th]:whitespace-nowrap [&>td]:py-3 [&>td]:px-4 border-b-gray-200",
                className
            )}
            {...props}
        >
            {children}
        </tr>
    ))
);
TR.displayName = "TR";