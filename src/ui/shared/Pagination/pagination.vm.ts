import { useSearchParams } from "react-router-dom";
import { PaginationVMType } from "./pagination.type";

export const PaginationVM = ({
    total,
    perPage = 10,
    pageChange,
}: PaginationVMType) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const params = new URLSearchParams(searchParams);
    const currentPage = Number(searchParams.get("PageNumber")) || 1;
    const pageCount = Math.ceil(total / perPage);

    const handlePageClick = ({ selected }: { selected: number }) => {
        if (selected !== 0) {
            params.set("PageNumber", String(selected + 1));
        } else {
            params.delete("PageNumber");
        }
        setSearchParams(params);
        pageChange?.(selected);
    };

    return { pageCount, currentPage, handlePageClick };
};
