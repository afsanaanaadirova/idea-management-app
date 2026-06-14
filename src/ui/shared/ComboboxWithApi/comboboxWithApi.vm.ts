import { useFormContext } from "react-hook-form";
import { ComboboxWithApiProps } from "./comboboxWithApi.type";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useClickAway } from "@/app/hooks/useClickAway";

export const ComboboxWithApiVM = <T extends Record<string, any>>({
    name,
    valueKey = "id" as keyof T,
    onChange,
    value,
    search,
    setSearch,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    multiple,
}: ComboboxWithApiProps<T>) => {
    const methods = useFormContext();
    const hasMethods = methods && methods.formState;
    const mainValue = hasMethods ? methods.getValues(name) : value;
    const [isOpen, setIsOpen] = useState(false);
    const { ref, inView } = useInView();
    const containerRef = useRef<HTMLDivElement>(null!) as React.RefObject<HTMLElement>;
    const inputRef = useRef<HTMLInputElement>(null);

    useClickAway(containerRef, () => setIsOpen(false));

    useEffect(() => {
        if (inView && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

    const handleSelect = (item: T) => {
        const value = item[valueKey];

        if (hasMethods) {
            if (multiple) {
                const currentValues = Array.isArray(mainValue) ? mainValue : [];
                let newValues: typeof currentValues;

                if (currentValues.includes(value)) {
                    newValues = currentValues.filter((v) => v !== value);
                } else {
                    newValues = [...currentValues, value];
                }

                methods.setValue(name, newValues, { shouldValidate: true });
            } else {
                methods.setValue(name, value, { shouldValidate: true });
            }
        }

        methods.trigger(name);
        onChange?.(item);
        multiple ? setIsOpen(true) : setIsOpen(false);
        setSearch("");
    };

    const handleClear = () => {
        if (hasMethods) {
            methods.setValue(name, multiple ? [] : null);
            methods.clearErrors(name);
            methods.trigger(name);
        }
        onChange?.(null);
        setSearch("");
        setIsOpen(false);
    };
    const displayValue = search
        ? search
        : mainValue
        ? multiple && Array.isArray(mainValue)
            ? data
                  .filter((item) => mainValue.includes(item[valueKey]))
                  .map((item) => item.name)
                  .join(", ")
            : data.find((item) => item[valueKey] === mainValue)?.name || ""
        : "";

    return {
        handleSelect,
        handleClear,
        displayValue,
        methods,
        mainValue,
        isOpen,
        isLoading,
        containerRef,
        inputRef,
        ref,
        isFetchingNextPage,
        setSearch,
        setIsOpen,
    };
};