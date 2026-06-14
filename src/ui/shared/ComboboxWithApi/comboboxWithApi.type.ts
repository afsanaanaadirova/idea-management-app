export type ComboboxWithApiProps<T> = {
    name: string;
    label: string;
    valueKey?: keyof T;
    className?: string;
    disabled?: boolean;
    hasSearch?: boolean;
    size?: number;
    onChange?: (value: T | null) => void;
    value?: T | null;
    data: T[];
    search: string;
    setSearch: (value: string) => void;
    fetchNextPage: any;
    hasNextPage: any;
    isFetchingNextPage: any;
    isLoading: boolean;
    multiple?: boolean;
};