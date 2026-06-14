

export type CheckboxType = {
    name: string;
    value?: string | number;
    checked?: boolean;
    onChange?: (val: boolean) => void;
    label?: string;
    labelClassName?: string;
    className?: string;
}


export type CheckboxVMType = {
    name: string;
    value?: string | number;
    checked?: boolean;
    onChange?: (val: boolean) => void
}