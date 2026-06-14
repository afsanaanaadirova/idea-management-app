import { TR } from ".";
import { cn } from "@/app/utils/cn";
import type { TableHeaderType } from "./table.type";

export const THead = <T extends { id: string | number }>({ data, headClassname }: { data: TableHeaderType<T>[], headClassname?: string }) => {

    return (
        <thead>
            <TR className={cn("bg-white h-[52px]", headClassname)}>
                {data.map((th) => {
                    return (
                        <th
                            key={th.id}
                            scope="col"
                            className={cn(
                                "h-12 first:rounded-bl-[10px] first:rounded-tl-[10px] last:rounded-br-[10px] last:rounded-tr-[10px] text-gray-600",
                                th.className
                            )}
                        >
                            {th.name}
                        </th>
                    );
                })}
            </TR>
        </thead>
    );
};