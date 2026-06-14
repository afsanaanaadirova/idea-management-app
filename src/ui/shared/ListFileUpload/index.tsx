import PlusSquareSVG from "@svg/plus-square.svg?react";
import TrashSVG from "@svg/Delete-image.svg?react";
import EyeSVG from "@svg/Eye-image.svg?react";
import { ListFileUploadType } from "./listFileUpload.type";
import DocumentIcon from "../DocumentIcon";
import { FieldErrorsImpl } from "react-hook-form";
import { ListFileUploadVM } from "./listFileUpload.vm";
import { getFileType } from "@/app/helpers/getFileType";

const ListFileUpload = ({
    name,
    fileData,
    value,
    label = "Sənədi yüklə",
    onChange,
    hasView = false,
    formatDescription,
    ...props
}: ListFileUploadType) => {
    const {
        errors,
        uploadedFile,
        handleChangeFile,
        handleRemoveFile,
        handlePreviewFile,
    } = ListFileUploadVM({ name, fileData, value, onChange });


    const renderInput = () => (
        <>
            <div
                className={`relative border-b flex items-center justify-between px-4 border h-14 rounded-lg ${props.disabled ? "bg-gray-100 border-gray-300" : "bg-white"
                    } ${errors[name] && uploadedFile && !uploadedFile.length ? "border-error-500" : ""}`}
            >
                <div className="flex gap-2 items-center">
                    <p className="text-gray-500 text-16px400">{label}</p>
                </div>
                <div className="flex">
                    <label
                        htmlFor={name}
                        className={`flex justify-center items-center h-10 rounded-md border border-gray-300 text-gray-500 bg-gray-100 cursor-pointer`}
                    >
                        <div className="text-gray-600 text-16px500 flex gap-1 p-4">
                            Yüklə <PlusSquareSVG className="h-6" />
                        </div>
                    </label>
                    <input
                        multiple
                        id={name}
                        type="file"
                        onChange={handleChangeFile}
                        {...props}
                        className="opacity-0 cursor-pointer w-full h-full text-15px400 border left-0 top-0 absolute"
                    />
                </div>
            </div>
            {
                errors[name] && uploadedFile && !uploadedFile.length || (
                    <p className="text-14px400 text-gray-400 mt-2">{formatDescription}</p>
                )
            }
        </>
    );

    const renderFile = (file: File, index: number) => {
        const hasError =
            errors[name] && (errors[name] as FieldErrorsImpl<any>)[index];

        return (
            <div key={file.name + index}>
                <div
                    className={`flex items-center justify-between px-2 gap-6 rounded-lg ${hasError ? "border-error-500" : ""
                        }`}
                >
                    <div className="flex flex-1 gap-2 items-center border-r border-gray-100">
                        {file.type && (
                            <DocumentIcon size={30} fileFormat={getFileType(file.type)} />
                        )}
                        <p
                            className={`text-16px400 ${file.name ? "text-gray-800" : "text-gray-500"
                                }`}
                        >
                            {file.name || label}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        {hasView && (
                            <button
                                type="button"
                                onClick={() => handlePreviewFile(file)}
                                className="rounded-lg size-8 flex items-center justify-center bg-gray-100 hover:brightness-90"
                            >
                                <EyeSVG />
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => handleRemoveFile(file)}
                            className="size-8 bg-error-100 hover:brightness-90 flex justify-center items-center rounded-lg"
                        >
                            <TrashSVG />
                        </button>
                    </div>
                </div>
                <div className="px-2">
                    {hasError && (
                        <p role="alert" className="text-error-500 text-14px400">
                            {(errors[name] as any)[index].message as string}
                        </p>
                    )}
                </div>
            </div>
        );
    };

    return (
        <>
            {uploadedFile && uploadedFile.length ? (
                <>
                    {renderInput()}
                    <div className="flex flex-col gap-3 my-4">
                        {uploadedFile.map(renderFile)}
                    </div>
                </>
            ) : (
                renderInput()
            )}
            <div className="mt-2">
                {errors[name] && (
                    <p role="alert" className="text-error-500 text-14px400">
                        {errors[name]!.message as string}
                    </p>
                )}
            </div>
        </>
    );
};

export default ListFileUpload;
