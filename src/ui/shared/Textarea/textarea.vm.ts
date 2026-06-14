import { useDebounce } from "@/app/hooks/useDebounce";
import { useUpdateEffect } from "@/app/hooks/useUpdateEffect";
import { ChangeEvent, useEffect, useState } from "react";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";
import { TextAreaVMType } from "./textarea.type";
import DOMPurify from "dompurify";


export const TextAreaVM = ({
    name,
    onDebounce,
    isDebounce,
    onChange,
    maxLength,
}: TextAreaVMType) => {
    const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
    const [dirty, setDirty] = useState(false);
    const [innerValue, setInnerValue] = useState<string | null>(null);
    const debouncedValue = useDebounce<string>(innerValue!, 500);

    const changeHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
        const sanitizedValue = DOMPurify.sanitize(e.target.value);
        if (isDebounce || !!maxLength) {
            setInnerValue(sanitizedValue);
        }
        if (!dirty) {
            setDirty(true);
        }
        onChange?.(sanitizedValue);
    };
    const reg = methods
        ? {
            ...methods.register?.(name, {
                onChange: changeHandler,
            }),
        }
        : undefined;
    const hasMethods = methods && methods.formState;

    useUpdateEffect(() => {
        if (dirty && isDebounce) {
            onDebounce?.(innerValue!);
        }
    }, [debouncedValue]);


    useEffect(() => {
        if (methods.formState.isValid) {
            setInnerValue(null);
        }
    }, [methods.formState.isSubmitted])

    const handleError = (key: string): string => {
        const keys = key.split(".");
        let result: Record<string, any> = methods.formState.errors;
        for (const k of keys) {
          if (result && result.hasOwnProperty(k)) {
            result = result[k];
          } else {
            return "";
          }
        }
        return result.message;
      };

    return {
        reg,
        methods,
        hasMethods,
        innerValue,
        setInnerValue,
        changeHandler,
        dirty,
        setDirty,
        handleError
    };
};
