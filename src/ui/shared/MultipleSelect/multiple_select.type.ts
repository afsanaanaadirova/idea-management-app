export type MultipleSelectType = {
    value: File;
    dataError: string;
    onChange: (data: { id: number; name: string; isSelect: boolean }) => void;
};
