import { CheckIcon, ChevronLeft, XSVG } from "@/data/assets/vectors";
import Loading from "../Loading";
import { ComboboxWithApiProps } from "./comboboxWithApi.type";
import { ComboboxWithApiVM } from "./comboboxWithApi.vm";

export const ComboboxWithApi = <T extends Record<string, any>>({
    name,
    label,
    valueKey = "id" as keyof T,
    className,
    disabled,
    hasSearch = true,
    size = 8,
    onChange,
    value,
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    search,
    setSearch,
    isFetchingNextPage,
    multiple = false,
}: ComboboxWithApiProps<T>) => {
    const {
        displayValue,
        handleClear,
        handleSelect,
        methods,
        mainValue,
        isOpen,
        containerRef,
        inputRef,
        ref,
        setIsOpen,
    } = ComboboxWithApiVM({
        data,
        name,
        label,
        valueKey,
        className,
        disabled,
        hasSearch,
        size,
        onChange,
        value,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        search,
        setSearch,
        multiple,
    });

    return (
        <div className={`relative ${className}`} ref={containerRef as React.RefObject<HTMLDivElement>}>
            <div className="relative">
                {!displayValue && (
                    <label className="absolute top-1/2 left-4 -translate-y-1/2 text-[14px]">{label}</label>
                )}

                <input
                    autoComplete="off"
                    ref={inputRef}
                    type="text"
                    name={name}
                    placeholder={displayValue}
                    onChange={async (e) => {
                        setSearch(e.target.value);
                        // if (!e.target.value) {
                        //     methods.trigger(name);
                        //     methods.setValue(name, "");
                        // }
                    }}
                    onFocus={() => setIsOpen(true)}
                    disabled={disabled}
                    className={`w-full px-3 py-2 h-14 border rounded-md truncate ${methods.formState.errors[name] ? "border-red-500" : "border-gray-300"
                        } ${disabled ? "bg-gray-100" : ""}`}
                />

                {/* <div className="border h-14 w-full rounded-md absolute top-0 flex items-center px-3 py-2">{displayValue}</div> */}

                {!hasSearch && (
                    <div
                        onClick={() => setIsOpen((prev) => !prev)}
                        className={`w-full h-14 border absolute inset-0 rounded-md ${methods.formState.errors[name] ? "border-red-500" : "border-gray-300"
                            }`}
                    />
                )}
                {(multiple && Array.isArray(mainValue) && mainValue.length > 0) || (!multiple && !!mainValue) ? (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-8 top-1/2 -translate-y-1/2 bg-gray-200 w-5 h-5 rounded-xl flex justify-center items-center hover:text-gray-700"
                    >
                        <XSVG className="size-3" />
                    </button>
                ) : null}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-xl flex justify-center items-center  hover:text-gray-700"
                >
                    <ChevronLeft className={`${!isOpen ? "-rotate-90" : "rotate-90"} size-5 duration-150`} />
                </button>
            </div>
            {methods.formState.errors[name] && (
                <p className="text-red-500 text-sm mt-1">{methods.formState.errors[name]?.message?.toString()}</p>
            )}
            {isOpen && (
                <div className="absolute z-30 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                    {isLoading ? (
                        <Loading className="w-12 h-12 mx-auto mt-4" />
                    ) : data.length === 0 ? (
                        <div className="p-2 text-center">No results found</div>
                    ) : (
                        data.map((item, index) => (
                            <div
                                key={`${item[valueKey]}-${index}`}
                                className={`p-2 cursor-pointer hover:bg-blue-50
    ${item.disabled ? "pointer-events-none bg-gray-50" : ""}
    ${multiple
                                        ? Array.isArray(mainValue) && mainValue.includes(item[valueKey])
                                            ? "bg-blue-50"
                                            : ""
                                        : mainValue === item[valueKey]
                                            ? "bg-blue-50"
                                            : ""
                                    }
`}
                                onClick={() => handleSelect(item)}
                            >
                                <div className="flex items-center justify-between">
                                    <span>{item["name"]}</span>
                                    {multiple
                                        ? Array.isArray(mainValue) &&
                                        mainValue.includes(item[valueKey]) && (
                                            <CheckIcon className="size-3 absolute right-3" />
                                        )
                                        : mainValue === item[valueKey] && (
                                            <CheckIcon className="size-3 absolute right-3" />
                                        )}
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={ref} />
                    {isFetchingNextPage && <Loading className="w-12 h-12 mx-auto mt-4" />}
                </div>
            )}
        </div>
    );
};