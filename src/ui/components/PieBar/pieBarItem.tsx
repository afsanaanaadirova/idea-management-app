import { ChartItemType } from "./pieBar.type";

export const createItems = <T extends ChartItemType>(data: T[]) => {
  return data.map(item => ({
    id: item.id,
    name: item.name,
    value: item.count,
  }));
};