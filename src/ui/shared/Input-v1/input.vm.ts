import { ChangeEvent, KeyboardEvent, useState } from "react";
import { FieldValues, UseFormReturn, useFormContext } from "react-hook-form";
import { InputVMType } from "./input.type";
import { useMask } from "@react-input/mask";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useUpdateEffect } from "@/app/hooks/useUpdateEffect";

export const InputVM = ({
  name,
  type,
  mask,
  pattern,
  isDebounce,
  onDebounce,
  onChange,
}: InputVMType) => {
  const methods: UseFormReturn<FieldValues> = useFormContext();

  const hasMethods = methods && methods.formState;

  const reg = methods ? methods.register(name) : undefined;

  const [innerValue, setInnerValue] = useState("");

  const debouncedValue = useDebounce(innerValue, 500);

  const inputMaskRef = useMask({
    mask,
    replacement: pattern,
  });

  useUpdateEffect(() => {
    if (isDebounce) {
      onDebounce?.(debouncedValue);
    }
  }, [debouncedValue]);

  const keyDownHandler = (e: KeyboardEvent<HTMLInputElement>) => {
    if (type === "number") {
      const blocked = ["e", "E", "+", "-", "."];
      if (blocked.includes(e.key)) e.preventDefault();
    }
  };

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;

    if (type === "number") {
      v = v.replace(/[^\d]/g, "");

      const input = e.currentTarget as HTMLInputElement;
      const maxAttr = input.max;
      const hasMax = !!maxAttr;
      const maxNum = hasMax ? Number(maxAttr) : undefined;
      const maxLen = hasMax ? String(maxAttr).length : undefined;

      if (hasMax) {
        if (maxLen && v.length > maxLen) v = v.slice(0, maxLen);
        if (maxNum !== undefined && v !== "" && Number(v) > maxNum) {
          v = String(maxNum);
        }
      }

      input.value = v;

      if (hasMethods && hasMax) {
        methods.setValue(name, v === "" ? null : Number(v), {
          shouldDirty: true,
          shouldValidate: true,
        });
      }
    }

    if (isDebounce) {
      setInnerValue(v);
    }

    onChange?.(v);
  };

  const numberInputOnWheelPreventChange = (
    e: React.WheelEvent<HTMLInputElement>
  ) => {
    const target = e.target as HTMLInputElement;
    target.blur();
    e.stopPropagation();
  };

  const preventScrolling =
    type === "number"
      ? {
          onWheel: numberInputOnWheelPreventChange,
        }
      : undefined;

  const regWithRef = mask
    ? {
        ...reg,
        ref: (e: HTMLInputElement) => {
          reg?.ref(e);
          inputMaskRef.current = e;
        },
      }
    : reg;

  return {
    reg: regWithRef,
    preventScrolling,
    hasMethods,
    methods,
    keyDownHandler,
    changeHandler,
  };
};