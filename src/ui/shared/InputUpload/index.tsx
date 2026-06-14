// import TrashSVG from "@svg/trash.svg?react";
// import TickSVG from "@svg/uploaded_tick.svg?react";
// import AttachmentSVG from "@svg/attachment-gray.svg?react";
import { getFileType } from "@/app/helpers/getFileType";
import { InputUploadType } from "./input_upload.type";
import DocumentIcon from "../DocumentIcon";
import { InputUploadVM } from "./input_upload.vm";

const InputUpload = (props: InputUploadType) => {
    const {
        label,
        name,
        acceptFileFormat,
        disabled,
        uploadUrl,
        fileName,
        fileUrl
    } = props;

    const { errors, uploadedFile, register, handleFileChange, removeFile } =
        InputUploadVM({
            onChange: props.onChange,
            fileName,
            fileUrl,
            name,
            uploadUrl,
        });

    return (
        <div>
            <label
                htmlFor={name}
                className={`border-b cursor-pointer relative block items-center gap-x-4 p-4 border h-[126px] border-gray-200 rounded-lg ${disabled ? "bg-gray-100 border-gray-300" : "bg-white"
                    } ${errors[name] ? "border-error-500" : "border-softBlack"} ${uploadedFile.name && "border-blue-500"
                    } `}
            >
                <span
                    className="block 
                            peer-focus:top-1/2 peer-focus:-translate-y-5 peer-focus:px-1 peer-focus:left-2 peer-focus:text-xs
                             pointer-events-none truncate duration-100 absolute text-gray-500 text-16px400 top-1/2 -translate-y-1/2 left-3"
                ></span>
                <div className="flex gap-2 items-center justify-center">
                    <div className="flex items-center flex-col">
                        <div className="border border-gray-200 rounded-lg shadow-[0_1px_2px_0_#1018280D] w-fit p-2.5">
                            <DocumentIcon
                                fileFormat={getFileType(uploadedFile.type)}
                                size={25}
                            /></div>
                        <p className="text-14px400 text-gray-600 pt-3.5">
                            <span className="text-14px600 text-blue-700">Click to upload</span> or drag and drop
                        </p >
                        <p className="text-14px400 text-gray-600 pt-1">DOCX,XLSX,PPTX və ya PDF (max. 20 mb)</p>
                    </div>
                    <p
                        className={`text-gray-500 text-16px400  ${uploadedFile.name && "text-gray-800"
                            }`}
                    >
                        {uploadedFile.name ? uploadedFile.name : label}
                    </p>
                </div>
                <div className="absolute right-2" onClick={removeFile}>
                    {uploadedFile.name && (
                        // <TrashSVG className="hover:bg-error-50 rounded-[10px]" />
                        <div>Sil</div>
                    )}
                </div>

                <input
                    accept={acceptFileFormat}
                    id={name}
                    type="file"
                    {...register?.(name)}
                    className={`pt-4 opacity-0 w-0 h-full dark:bg-softBlack dark:text-white peer text-15px400`}
                    onChange={handleFileChange}
                />
                {uploadedFile?.loading > 0 && uploadedFile?.loading < 100 && (
                    <div className="bg-gray-100 h-1 w-full absolute left-0 bottom-0 rounded-b-lg">
                        <div
                            style={{ width: `${uploadedFile.loading}%` }}
                            className={`bg-blue-600  rounded-b-lg w-0 h-full text-sm transition-width ease-in-out duration-100`}
                        ></div>
                    </div>
                )}
            </label>
            <div className="mt-2">
                {errors[name] && (
                    <p role="alert" className="text-error-500 text-14px400">
                        {errors[name]!.message as string}
                    </p>
                )}
            </div>
        </div>
    );
};

export default InputUpload;
