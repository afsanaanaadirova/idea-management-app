import type { GroupField, SingleField } from "../FilterButton/filter_button.type";

export type IdeasHeaderControlsVMType = {
    searchParams: URLSearchParams;
    setSearchParams: (
        params: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams)
    ) => void;
};

export type FieldType = SingleField | GroupField;
