export type TextEditorType = {
    name: string;
    value?: string;
    onChange?: (value: string) => void;
    isDebounce?: boolean;
    closeModal?: () => void;
    title?: string;
    subTitle?: string;
    maxLength:number;
};

export type TextEditorVMType = Pick<
    TextEditorType,
    "value" | "onChange" | "isDebounce" | "name"
>;
