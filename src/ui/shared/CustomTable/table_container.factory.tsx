import { Fragment } from "react";
import { cn } from "@/app/utils/cn";
import { TableContainerVM } from "./table_container.vm";
import { getNestedValue } from "@/app/helpers/getNestedValue";
import { RequestStateEnum } from "@/data/enum/request_state.enum";
import { TD, TR, THead } from ".";
import type { BaseRowType, TableContainerFactoryType } from "./table.type";

const TableContainerFactory = <
    TMain extends BaseRowType,
    TNested extends BaseRowType = TMain
>({ bodyData, state, trClassname, headData, nestedData }: TableContainerFactoryType<TMain, TNested>) => {
    const { openRows, toggleRow, heights, rowRefs } = TableContainerVM({ bodyData, nestedData });
    const renderRow = (row: TMain, rowIndex: number) => {
        const hasChildren = !!row.children?.length;
        const isOpen = !!openRows[row.id];

        const nextRow = bodyData[rowIndex + 1];
        const isNextOpen = nextRow ? !!openRows[nextRow.id] : false;

        return (
            <Fragment key={row.id}>
                <TR
                    onClick={() => hasChildren && toggleRow(row.id)}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    className={cn(
                        "w-full [&>td]:border-b last:[&>td]:border-0",
                        hasChildren && "cursor-pointer",
                        isOpen && "border-none",
                        typeof trClassname === "string" ? trClassname : trClassname?.(row),
                        isNextOpen && "[&>td]:border-b-0",
                    )}
                >
                    {headData.map((header) => (
                        <TD key={header.id} className={cn(header.className, "border-b border-b-gray-200",
                            openRows[row.id] ? "border-t border-gray-200 border-separate border-spacing-0 overflow-hidden  first:border-l last:border-r first:rounded-tl-2xl last:rounded-tr-2xl" : "",
                        )}>
                            {header.render
                                ? header.render(row, rowIndex, openRows, toggleRow)
                                : getNestedValue(row, header.key!)}
                        </TD>
                    ))}
                </TR>


                {hasChildren && nestedData && (
                    <TR className={cn("border-b border-b-gray-200 ",
                        openRows[row.id] ? "border border-gray-200 !border-t-0 overflow-hidden" : "",
                    )}>
                        <TD colSpan={headData.length} className={cn("!h-0 !p-0",
                            openRows[row.id] ? " border-gray-200 first:border-l last:border-r first:rounded-bl-2xl last:rounded-br-2xl" : "",
                        )}
                        >
                            <div
                                ref={(el) => {
                                    if (el) rowRefs.current[row.id] = el;
                                }}
                                style={{ height: isOpen ? heights[row.id] : 0 }}
                                className={cn(
                                    "overflow-hidden transition-[height,padding] duration-300 ease-in-out ",
                                    isOpen ? "p-2" : "p-0"
                                )}
                            >
                                <table className="w-full border-separate border-spacing-0 overflow-hidden">
                                    <THead data={nestedData} />
                                    <tbody>
                                        {row.children?.map((child, childIndex) => (
                                            <TR className="last:[&>td]:border-0" key={child.id}  >
                                                {nestedData.map((nested) => (
                                                    <TD key={nested.id}>
                                                        {nested.render
                                                            ? nested.render(child as TNested, childIndex)
                                                            : nested.key
                                                                ? getNestedValue(child, nested.key as unknown as string)
                                                                : null}
                                                    </TD>
                                                ))}
                                            </TR>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </TD>
                    </TR>
                )
                }
            </Fragment >
        );
    };

    const render = () => {
        if (state === RequestStateEnum.LOADING) {
            return Array.from({ length: 5 }).map((_, i) => (
                <TR key={i} className="border-transparent">
                    {headData.map((_, idx) => (
                        <TD key={idx}>
                            <div className="w-full h-4 bg-gray-100 animate-pulse rounded" />
                        </TD>
                    ))}
                </TR>
            ));
        }

        if (state === RequestStateEnum.EMPTY) {
            return (
                <TR>
                    <TD colSpan={headData.length} className="text-center py-6 text-gray-500">
                        No data available
                    </TD>
                </TR>
            );
        }

        return bodyData.map((row, rowIndex) => renderRow(row, rowIndex));
    };

    return { render } as const;
};

export default TableContainerFactory;