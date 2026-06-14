import { BaseType } from "@/data/types/base.type";
import { useState, useEffect } from "react";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";

interface CheckboxGroupVMProps<T extends BaseType> {
  name: string;
  value?: number[];
  data: T[];
  onChange?: (value: T) => void;
}

const CheckboxGroupVM = <T extends BaseType>({
  name,
  value,
  onChange,
  data
}: CheckboxGroupVMProps<T>) => {
  const methods: UseFormReturn<FieldValues> = useFormContext();
  const hasMethods = !!methods?.formState;
  const mainValue = hasMethods ? methods.getValues(name) : value;
  
  const initialValue = (val: BaseType): number[] => {
    if (!Array.isArray(val)) return [];
    return val.filter((v: BaseType) => typeof v === "number");
  };

  const [innerValue, setInnerValue] = useState<number[]>(() => initialValue(mainValue));

  useEffect(() => {
    setInnerValue(initialValue(mainValue));
  }, [mainValue]);

  const handleCheck = (checked: boolean, id: number) => {
    let newValue: number[];
    if (checked) {
      newValue = [...innerValue, id];
      const selectedItem = data.find((item) => item.id === id);
      if (selectedItem) onChange?.(selectedItem);
    } else {
      newValue = innerValue.filter((itemId) => itemId !== id);
    }

    setInnerValue(newValue);

    if (methods) {
      methods.setValue(name, newValue);
      methods.trigger(name);
    }
  };

  return {
    innerValue,
    handleCheck
  };
};

export default CheckboxGroupVM;
