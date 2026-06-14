import { BaseType } from "@/data/types/base.type";
import { ReactElement } from "react";

export type SelectDataType = Omit<BaseType, "id"> & {
  id: number | null;
  disabled?: boolean;
};

type FieldBase = {
  name: string;
  label?: string;
  placeholder?: string;
  data?: SelectDataType[];
  keys?: [string, string];
  view?: string;
};

export type InputField = FieldBase & {
  inputType: "input" | "autocomplete" | "datepicker" | "tin" | "date";
  onChange?: (val: string) => void;
};

export type SelectField = FieldBase & {
  inputType: "select";
  onChange?: (val: SelectDataType) => void;
};

export type CheckboxField = FieldBase & {
  inputType: "checkbox";
  value?: string | number;
  checked?: boolean;
  onChange?: (val: boolean) => void;
};

export type SingleField = InputField | SelectField | CheckboxField;

export type GroupField = {
  type: "group";
  groupName?: string;
  fields: SingleField[];
};

export type Props = {
  fields: (SingleField | GroupField)[];
  right?: boolean;
  buttonClassName: string;
  titleText?: string;
  button: ReactElement;
  titleClassName?: string;
  panelClassName: string;
  buttons?: React.ReactNode | ((props: { close: () => void }) => React.ReactNode);
};
