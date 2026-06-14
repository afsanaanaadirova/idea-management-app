import { DetailedHTMLProps, InputHTMLAttributes } from "react";

export type FileDataType = {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  url: string;
  isLoading: boolean;
  progress: number;
};

export type MultipleFileUploadType = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  any & {
    value: File;
    name: string;
    fileData?: FileDataType[];
    label?: string;
    disabled?: boolean;
    onChange: (data: File | undefined) => void;
    hasView?: boolean;
    acceptFileFormat?: string;
    formatDescription?: string;
  };

// export type MultipleFileUploadType = {
//     value: File;
//     name: string;
//     label?: string;
//     disabled?: boolean;
//     onChange: (data: File | undefined) => void;
//     hasView?: boolean;
//     acceptFileFormat?: string;
//     formatDescription?: string;
// };

export type MultipleFileUploadVMType = Pick<
  MultipleFileUploadType,
  "name" | "fileData" | "value" | "onChange"
>;

export type Props = {
  onChange?: (files: FileDataType[]) => void,
  name: string
}
