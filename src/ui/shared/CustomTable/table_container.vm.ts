import type { BaseModel } from "@/app/entities/general/models/base.model";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PaginationType } from "../Pagination/pagination.type";

const tableDataSelectRangeData = [
    { id: 1, name: "10" },
    { id: 2, name: "20" },
    { id: 3, name: "30" },
    { id: 4, name: "40" },
    { id: 5, name: "50" },
];

export const TableContainerVM = <T>({
    pagination,
    bodyData,
    nestedData
}: {
    pagination?: PaginationType;
    bodyData?: T[];
    nestedData?: any;
}) => {
    const [openRows, setOpenRows] = useState<Record<string | number, boolean>>({});
    const [searchParams] = useSearchParams();
    const pageSize = searchParams.get("PageSize");

    const tableData = tableDataSelectRangeData.find(
        (item) => item.name === pageSize
    );
    const [tableDataSelectRange, setTableDataSelectRange] = useState<BaseModel>(
        tableData || tableDataSelectRangeData[0]
    );

    useEffect(() => {
        if (tableData) {
            setTableDataSelectRange(tableData)
        }
    }, [pageSize, tableData])

    const toggleRow = (id: string | number) => {
        setOpenRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const maxVisible = Number(tableDataSelectRangeData[tableDataSelectRangeData.length - 1].name)
    const minVisible = Number(tableDataSelectRangeData[0]?.name)

    const filteredTableDataSelectRangeData = tableDataSelectRangeData.filter(
        (item) =>
            Number(item.name) <= maxVisible &&
            Number(item.name) < (pagination?.total ?? 0) + minVisible
    );

    //The accordion can smoothly expand/collapse based on content size.
    const [heights, setHeights] = useState<Record<string | number, number>>({});
    const rowRefs = useRef<Record<string | number, HTMLDivElement>>({});

    useEffect(() => {
        const newHeights: Record<string | number, number> = {};
        Object.keys(rowRefs.current).forEach((id) => {
            const el = rowRefs.current[id];
            if (el) {
                newHeights[id] = el.scrollHeight + 10;
            }
        });
        setHeights(newHeights);
    }, [bodyData, nestedData]);
    
    return {
        rowRefs,
        heights,
        minVisible,
        openRows,
        toggleRow,
        pageSize,
        tableDataSelectRange,
        setTableDataSelectRange,
        tableDataSelectRangeData,
        filteredTableDataSelectRangeData
    };
};