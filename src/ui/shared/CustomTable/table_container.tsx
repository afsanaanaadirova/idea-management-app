import { cn } from "@/app/utils/cn";
import Pagination from "../Pagination";
import { RequestStateEnum } from "@/data/enum/request_state.enum";
import TableContainerFactory from "./table_container.factory";
import type { BaseRowType, TableType } from "./table.type";
import { THead } from ".";

export const TableContainer = <
  TMain extends BaseRowType,
  TNested extends BaseRowType = TMain
>({
  headData,
  bodyData,
  state = RequestStateEnum.SUCCESS,
  mainTableClassname,
  trClassname,
  headClassname,
  title,
  titleClassname,
  wrapperClassName,
  showRange,
  pagination,
  nestedData,
}: TableType<TMain, TNested>) => {

  const { render } = TableContainerFactory<TMain, TNested>({
    bodyData,
    state,
    trClassname,
    headData,
    nestedData,
  });

  const showFooter = state === RequestStateEnum.SUCCESS;

  return (
    <div className={`flex flex-col relative z-20 ${mainTableClassname}`}>
      <div className="z-10">
        <div className="inline-block min-w-full">
          <div className={cn("rounded-xl", !!title && "border border-[#E3E8EF] p-2", wrapperClassName)}>
            {title && <div className={cn("px-4 pt-5 pb-2 mb-2", titleClassname)}>{title}</div>}
            <div className="relative w-full rounded-2xl">
              {/* header table */}
              <table className="table-fixed w-full text-left text-sm font-light bg-white ">
                <THead data={headData} headClassname={headClassname} />
              </table>

              {/* body table */}
              <div className="">
                <table className="table-fixed w-full text-left text-sm font-light bg-white border-separate border-spacing-0 overflow-hidden">
                  <tbody>{render()}</tbody>
                </table>
              </div>
            </div>
          </div>
          {showFooter && (
            <div className="flex w-full flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between sm:items-center mt-6">
              {pagination &&
                state === RequestStateEnum.SUCCESS &&
                pagination.total! > 1 && (
                  <div className="bg-white w-full px-4 py-8 border-t border-gray-100">
                    <Pagination
                      showRange={showRange}
                      total={pagination.total!}
                      perPage={pagination.perPage}
                    />
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
