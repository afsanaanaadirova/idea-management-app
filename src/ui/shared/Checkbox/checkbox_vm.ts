import { useState } from "react";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";
import { CheckboxVMType } from "./checkbox.type";

const useCheckboxVM = ({ name, value, checked, onChange }: CheckboxVMType) => {
  const methods: UseFormReturn<FieldValues> | undefined = useFormContext();
  const hasMethods = !!methods?.formState;

  const [localChecked, setLocalChecked] = useState<boolean>(checked ?? false);

  const currentFormValue = hasMethods ? methods.getValues(name) : undefined;
  const isArrayField = Array.isArray(currentFormValue);

  const resolvedChecked = (() => {
    if (!hasMethods) return localChecked;
    if (isArrayField) {
      if (value === undefined) return false;
      return (currentFormValue as Array<string | number>).includes(value);
    }
    return currentFormValue as boolean;
  })();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;

    if (hasMethods) {
      if (isArrayField) {
        const prev = (methods.getValues(name) as Array<string | number>) ?? [];
        const next = newValue
          ? Array.from(new Set([...prev, value as any]))
          : prev.filter((v) => v !== (value as any));
        methods.setValue(name, next);
        methods.trigger(name);
      } else {
        methods.setValue(name, newValue);
        methods.trigger(name);
      }
    } else {
      setLocalChecked(newValue);
    }

    onChange?.(newValue);
  };

  return {
    checked: resolvedChecked,
    handleChange,
    hasMethods,
    methods,
  };
};

export default useCheckboxVM;
