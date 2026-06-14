import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";

const CriteriaAccordionItemVM = ({ name }: { name: string }) => {
  const inputRef = useRef<HTMLDivElement>(null);
  const methods = useFormContext();
  const isChecked = methods.watch(`${name}.check`);
  const value = methods.watch(`${name}.value`);

  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (inputRef.current) {
      setHeight(inputRef.current.scrollHeight);
    }
  }, [isChecked]);

  const handleCheck = (v: boolean) => {
    methods.setValue(`${name}.check`, v, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true, 
    });

    if (!v) {
      methods.setValue(`${name}.value`, "", {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  };

  const handleValueChange = (val: string) => {
    methods.setValue(`${name}.value`, val, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true, 
    });
  };

  useEffect(() => {
    if (isChecked && value?.trim()) {
      methods.clearErrors("criterions");
    }
  }, [isChecked, value]);

  return { inputRef, handleCheck, handleValueChange, isChecked, height, value };
};

export default CriteriaAccordionItemVM;
