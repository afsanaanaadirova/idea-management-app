import { RadioGroup as HRadioGroup, Radio } from "@headlessui/react";
import { type ReactNode } from "react";
import { RadioGroupVM } from "./radio_group.vm";
import { RadioGroupType } from "./radio_group.type";
import { cn } from "@/app/utils/cn";
import { handleError } from "@/app/helpers/handleError";

const RadioGroup = <
    T extends { id: number; disabled?: boolean; render: ReactNode }
>({
    name,
    data,
    className,
    value,
    onChange,
    color,
}: RadioGroupType<T>) => {
    const { innerValue, handleSelect, hasMethods, methods } = RadioGroupVM({
        data,
        name,
        value,
        onChange,
    });
    const hasError =
        hasMethods &&
        handleError(name, methods) &&
        methods.formState.submitCount > 0;


    return (
        <HRadioGroup
            value={innerValue}
            onChange={handleSelect}
            className={className}
            aria-label={name}
        >
            {data.map((d) => (
                <Radio
                    key={d.id}
                    value={d}
                    disabled={d.disabled}
                    className={cn(`cursor-pointer w-full rounded-lg border border-gray-300 flex px-4 py-2 items-center `,
                        hasError ? "border-red-500" : "border-gray-300"
                    )}
                >
                    {({ checked }) => (
                        <div className="flex gap-2">
                            <div
                                className={cn(`size-6 rounded-full ${checked ? `${color}` : "border border-gray-300"
                                    } flex items-center justify-center`)}
                            >
                                {checked && <div className="bg-white rounded-full size-2 flex" />}
                            </div>
                            <div>{d.render}</div>
                        </div>
                    )}
                </Radio>
            ))}
            {hasError && (
                <span role="alert" className="text-red-500 text-14px400">
                    {handleError(name, methods)}
                </span>
            )}
        </HRadioGroup>
    );
};

export default RadioGroup;
