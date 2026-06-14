import ReactPaginate from "react-paginate";
import type { PaginationType } from "./pagination.type";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/app/utils/cn";
import Select from "../Select";
import { ChevronDown } from "@/data/assets/vectors";

const Pagination = ({ total, perPage, pageChange,showRange }: PaginationType) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("PageNumber")) || 1;

  const handlePageClick = (page: { selected: number }) => {
    setSearchParams((prevParams) => {
      const params = new URLSearchParams(prevParams);
      if (page.selected !== 0) {
        params.set("PageNumber", (page.selected + 1).toString());
      } else {
        params.delete("PageNumber");
      }
      return params;
    });
    pageChange?.(page.selected);
  };

  const handlePerPageChange = (val: { id: number; name: string } | null) => {
    setSearchParams((prevParams) => {
      const params = new URLSearchParams(prevParams);
      if (val) {
        params.set("PageSize", val.name);
        params.delete("PageNumber");
      } else {
        params.delete("PageSize");
        params.delete("PageNumber");
      }
      return params;
    });
  }

  const startItem = (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, total);

  return (
    <div
      className={cn(
        "w-full flex items-center gap-x-4",
        total ? "justify-between" : "justify-end"
      )}
    >
      {total > perPage && (
        <div className="flex-1">
          <ReactPaginate
            containerClassName="w-fit py-1 px-4 flex items-center gap-x-4 rounded select-none"
            pageClassName="h-9 flex items-center text-center rounded-md hover:bg-gray-100"
            pageLinkClassName="size-10 flex justify-center items-center cursor-pointer"
            activeClassName="bg-blue-50 pointer-events-none"
            previousClassName="previous cursor-pointer [&.disabled]:pointer-events-none [&.disabled]:opacity-50"
            nextClassName="next cursor-pointer [&.disabled]:pointer-events-none [&.disabled]:opacity-50"
            previousLabel={
              <div className="h-10 px-4 flex justify-center items-center hover:bg-gray-100 border border-gray-200 rounded-md">
                <ChevronDown className="size-4 rotate-90" />
              </div>
            }
            nextLabel={
              <div className="h-10 px-4 flex justify-center items-center hover:bg-gray-100 border border-gray-200 rounded-md">
                <ChevronDown className="size-4 -rotate-90" />
              </div>
            }
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            initialPage={
              searchParams.get("PageNumber")
                ? Number(searchParams.get("PageNumber")) - 1
                : 0
            }
            pageCount={Math.ceil(total / perPage)}
            onPageChange={handlePageClick}
          />
        </div>
      )}
       {showRange && (
        <div className="flex-1 flex justify-end items-center gap-x-3">
          <p className="text-14px500">
            {total} müraciətdən {startItem}-{endItem} arası göstərilir
          </p>
          <Select
            name="per page"
            hasReset={false}
            value={perPage.toString()}
            dataType="name"
            className="w-24"
            data={[
              { id: 1, name: "5" },
              { id: 2, name: "10" },
              { id: 3, name: "20" },
              { id: 4, name: "30" },
            ]}
            onChange={handlePerPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default Pagination;