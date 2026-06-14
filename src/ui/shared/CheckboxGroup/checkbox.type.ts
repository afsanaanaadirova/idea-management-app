import { BaseType } from "@/data/types/base.type";
import { ReactNode } from "react";

export type CheckboxGroupType<T extends BaseType> = {
    name: string;
    value?: number[];
    data: T[];
    onChange?: (value: T) => void;
    render?: (item: T, val:boolean) => ReactNode;
    className?: string;
};
