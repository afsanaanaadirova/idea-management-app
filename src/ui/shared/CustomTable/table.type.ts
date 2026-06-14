import type { RequestStateEnum } from "@/data/enum/request_state.enum";
import { NestedKeysType } from "@/data/types/nested_keys.type";
import type React from "react";

export type ID = string | number;

export interface BaseRowType {
  id: ID;
  children?: BaseRowType[];
  [key: string]: any;
}

export type RenderFn<T> = (
  row: T,
  rowIndex: number,
  openRowKeys?: Record<string, boolean>,
  toggleRow?: (id: string | number) => void
) => React.ReactNode;

export interface TableHeaderType<T> {
  id: ID;
  name?: React.ReactNode;
  key?: NestedKeysType<T>;
  className?: string;
  width?: number | string;
  render?: RenderFn<T>;
}

export interface PaginationMeta {
  func?:()=>void,
  total: number;
  perPage: number;
}

export type RowClassName<T> = string | ((row: T) => string | undefined);

export interface TableType<
  TMain extends BaseRowType,
  TNested extends BaseRowType = TMain
> {
  headData: TableHeaderType<TMain>[];
  bodyData: TMain[];
  state?: RequestStateEnum;
  trClassname?: RowClassName<TMain>;
  headClassname?: string;
  mainTableClassname?: string;
  title?: React.ReactNode;
  titleClassname?: string;
  wrapperClassName?:string;
  showRange?: boolean;
  pagination?: PaginationMeta;
  nestedData?: TableHeaderType<TNested>[];
  setSearchParams?: (updater: any) => void;
}

export interface TableContainerFactoryType<
  TMain extends BaseRowType,
  TNested extends BaseRowType = TMain
> {
  bodyData: TMain[];
  state: RequestStateEnum;
  trClassname?: RowClassName<TMain>;
  headData: TableHeaderType<TMain>[];
  nestedData?: TableHeaderType<TNested>[];
}

export type TableDataCellProps =
  React.TdHTMLAttributes<HTMLTableCellElement> & {
    className?: string;
  };

export type TableRowProps = React.HTMLAttributes<HTMLTableRowElement> & {
  className?: string;
};

export type TableDataCellNTableRowType = TableDataCellProps & TableRowProps;
