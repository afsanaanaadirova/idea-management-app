import { BaseModel } from "@/data/model/base.model";
import type { Overwrite } from "@/data/types/overwrite.type";
import { SelectOptionVariantEnum } from "./select.enum";


export type SelectDataType = Overwrite<BaseModel, { id: number | null }> & {
  disabled?: boolean;
  [key: string]: any;
};

export type SelectType<T extends SelectDataType> = {
  data: T[];
  className?: string;
  label?: string;
  labelClassname?: string;
  buttonClassname?: string;
  name: string;
  hasReset?: boolean;
  isTriggered?: boolean;
  disabled?: boolean;
  placeholder?: string;
  variant?: SelectOptionVariantEnum;
  dataType?: string;
  fullValue?: boolean;

} & (
    | {
      multiple?: false;
      value?: T | null | number | string;
      onChange?: (value: T) => void;
    }
    | {
      multiple?: true;
      value?: T[] | null | number[] | string[];
      onChange?: (value: T[]) => void;
    }
  );
