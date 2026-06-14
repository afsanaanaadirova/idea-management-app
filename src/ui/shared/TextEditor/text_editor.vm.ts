import { useDebounce } from "@/app/hooks/useDebounce";
import { useUpdateEffect } from "@/app/hooks/useUpdateEffect";
import { useState } from "react";
import { FieldValues, UseFormReturn, useFormContext } from "react-hook-form";
import { TextEditorVMType } from "./text_editor.type";
import { handleError } from "@/app/helpers/handleError";

export const TextEditorVM = ({
    value,
    onChange,
    isDebounce,
    name,
}: TextEditorVMType) => {
    const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
    const hasMethods = methods && methods.formState;
    const hasError =
        hasMethods &&
        handleError(name, methods) &&
        methods.formState.submitCount > 0;
    const [innerValue, setInnerValue] = useState<string>(value || "");
    const debouncedValue = useDebounce<string>(innerValue, 500);

    useUpdateEffect(() => {
        if (isDebounce) {
            onChange?.(innerValue);
        }
    }, [debouncedValue]);

    const modules = {
        toolbar: [
            ["bold", "italic", "underline", "link"],
            [{ list: "ordered" }, { list: "bullet" }],
        ],
    };
    const styles = `.ql-editor { border-color: ${methods.formState.errors[name] ? "red" : "#ccc"
        }}`;

    const handleChange = (editorState: string) => {
        methods.setValue(name, editorState)
        setInnerValue(editorState);
        onChange?.(editorState);
    };

    useUpdateEffect(() => {
        setInnerValue(value!);
        onChange?.(value!);
    }, [value])

    return { methods, innerValue, modules, styles, handleChange, hasError };
};
