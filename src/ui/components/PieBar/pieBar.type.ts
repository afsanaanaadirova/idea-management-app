export type PieBarType<T> = {
  data: T[] ;
  title?: string;
  count: number;
  isReady?: boolean;
  isLoading?: boolean;
  regionIdStart?: number | undefined,
  regionIdEnd?: number | undefined,
  onSelect?: (id: number) => void;
  className?: string,
  setMonth?: (val: number) => void,
  datas?: T[],
  exportTopOrganinFetch?: any,
  handleExport?: any,
};

export type ChartItemType = {
  id: number;
  name: string;
  count: number;
};
