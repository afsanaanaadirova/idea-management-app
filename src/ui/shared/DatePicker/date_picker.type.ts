import type { ClassNameValue } from "tailwind-merge";

export type DatePickerType = {
  name?: string;
  placeholder?: string;
  value?: string;
  error?: boolean;
  setValue?: (value: string) => void;
  minDate?: Date;
  disabled?: boolean;
  className?: ClassNameValue;
};


export type DatePickerVMType = {
  DATE_FORMAT: string;
  value?: string;
  setValue?: (value: string) => void;
  name?: string;
  minDate?: Date;
};