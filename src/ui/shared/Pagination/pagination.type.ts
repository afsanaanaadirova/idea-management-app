export type PaginationType = {
  total: number;
  perPage: number;
  active?: number;
  pageChange?: (page: number) => void;
  showRange?:boolean
};

export type PaginationVMType = Pick<
  PaginationType,
  "total" | "perPage" | "pageChange"
>;
