import { ReactNode } from "react";

export type BottomItemType = {
    id: number,
    name: string;
};

export type BottomDataType = {
    data?: BottomItemType[]
    children?: ReactNode,
};