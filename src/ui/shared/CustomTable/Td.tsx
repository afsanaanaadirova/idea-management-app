import { forwardRef, memo } from "react";
import { cn } from "@/app/utils/cn";
import type { TableDataCellProps } from "./table.type";

export const TD = memo(
    forwardRef<HTMLTableCellElement, TableDataCellProps>(
        ({ children, className, ...rest }, ref) => (
            <td ref={ref} className={cn("w-auto 14px400 h-[60px] border-b border-gray-200 ", className)} {...rest}>
                {children}
            </td>
        )
    )
);
TD.displayName = "TD";