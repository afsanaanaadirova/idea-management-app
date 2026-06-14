import { UseFormReturn } from "react-hook-form";

export const handleError = (
  key: string,
  methods: UseFormReturn<any>
): string => {
  const { errors, touchedFields, isSubmitted } = methods.formState;

  let result: any = errors;
  const keys = key.replace(/\[(\d+)\]/g, ".$1").split(".");

  for (const k of keys) {
    if (result && Object.prototype.hasOwnProperty.call(result, k)) {
      result = result[k];
    } else {
      return "";
    }
  }

  const isTouched = keys.reduce((acc, k) => acc?.[k], touchedFields);

  if (!result?.message || (!isTouched && !isSubmitted)) return "";

  return result.message;
};
