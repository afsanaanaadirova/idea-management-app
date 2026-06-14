
export type FilesType = {
  name: string;
  type: string;
  loading: number;
};

// export type InputUploadType = Omit<
//   InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>,
//   "onChange"
// > & {
//   label?: string;
//   name: string;
//   onChange?: (files: FileList) => void;
//   fileName?: string;
//   fileUrl?: string;
//   acceptFileFormat?: string;
//   formatDescription?: string;
//   // fileToken?: string;
//   uploadUrl: string;
//   disabled?: boolean;
// };

export type InputUploadType = {
  label?: string;
  name: string;
  onChange?: (files: FileList) => void;
  fileName?: string;
  fileUrl?: string;
  acceptFileFormat?: string;
  // fileToken?: string;
  uploadUrl: string;
  disabled?: boolean;
};

export type InputUploadVMType = Pick<
  InputUploadType,
  "onChange" | "fileName" | "fileUrl" | "name" | "uploadUrl"
>;
