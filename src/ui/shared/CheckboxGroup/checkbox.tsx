import { Checkbox } from "@headlessui/react";
import { cn } from "@/app/utils/cn";
import { ReactNode } from "react";

interface CheckboxCustomProps {
    id: string;
    name: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    className?: string;
    children?: ReactNode;
}

const CheckboxCustom = ({
    id,
    name,
    checked,
    onChange,
    className,
    children
}: CheckboxCustomProps) => {
    return (
        <>
            <Checkbox
                id={id}
                name={name}
                checked={checked}
                onChange={onChange}
                className={cn(
                    "flex items-center justify-center group w-6 h-6 rounded border bg-white data-[checked]:bg-blue-500 cursor-pointer",
                    className
                )}
            >
                {children}
            </Checkbox>
        </>
    );
};

export default CheckboxCustom;
