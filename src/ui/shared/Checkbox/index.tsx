import { handleError } from "@/app/helpers/handleError";
import { CheckboxType } from "./checkbox.type";
import useCheckboxVM from "./checkbox_vm";
import { cn } from "@/app/utils/cn";
import { CheckIcon } from "@/data/assets/vectors";
import "./style.css";

const Checkbox = ({ name, value, checked, onChange, label, labelClassName, className }: CheckboxType) => {
    const { checked: isChecked, handleChange, hasMethods, methods } = useCheckboxVM({
        name,
        value,
        checked,
        onChange,
    });

    const id = value !== undefined ? `${name}-${value}` : name;

    return (
        <>
            <label htmlFor={id} className="flex items-center gap-2 cursor-pointer relative">
                <input
                    type="checkbox"
                    id={id}
                    checked={isChecked}
                    onChange={handleChange}
                     value={value ?? ""} 
                    className="absolute opacity-0 w-0 h-0"
                />
                <div
                    className={cn(
                        "flex items-center justify-center w-6 h-6 p-0.5 rounded border border-gray-200 bg-white transition-colors cursor-pointer",
                        isChecked && "bg-blue-600 border-blue-600",
                        className
                    )}
                >
                    <CheckIcon 
                        className={cn(
                            "text-white transition-opacity duration-200",
                            isChecked ? "opacity-100" : "opacity-0"
                        )} 
                    />
                </div>
                {label && (
                    <h1 className={cn(labelClassName, "text-18px500")}>{label}</h1>
                )}
            </label>

            {hasMethods && handleError(name, methods) && (
                <span role="alert" className="text-error-600">
                    {handleError(name, methods)}
                </span>
            )}
        </>
    );
};

export default Checkbox;
