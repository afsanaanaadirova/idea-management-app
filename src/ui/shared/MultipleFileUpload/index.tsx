import DocumentIcon from "../DocumentIcon";
import { getFileType } from "@/app/helpers/getFileType";
import { DefaultFileIcon, RemoveIcon } from "@/data/assets/vectors";

import { handleError } from "@/app/helpers/handleError";
import { cn } from "@/app/utils/cn";
import { MultipleFileUploadVM } from "./MultipleFileUploadVM";
import { Props } from "./multipleFileUpload.type";

const MultipleFileUpload = ({
    onChange,
    name,
}: Props) => {
    const { files,
        removeFile,
        error,
        handleDrop,
        handleFilesChange,
        isDragging,
        hasMethods,
        methods,
        setIsDragging,
        inputRef } = MultipleFileUploadVM({
            onChange,
            name,
        });
    return (
        <div className="space-y-4">
            <div
                className={cn(
                    "border border-dashed rounded-lg p-6 text-center cursor-pointer transition",
                    isDragging ? "border-blue-600 bg-blue-50" : "border-gray-300",
                    hasMethods && handleError(name, methods)
                        ? "border-error-600"
                        : "focus-within:border-gray-300"
                )}
                onClick={() => {
                    inputRef.current?.click()
                  
                }}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
            >
                <input
                    id={name}
                    type="file"
                    multiple
                    className="hidden"
                    {...methods.register(name)}
                    ref={inputRef}
                    onChange={(e) => handleFilesChange(e.target.files)}
                />
                <div className="flex items-center flex-col">
                    <div className="border border-gray-200 rounded-lg shadow-[0_1px_2px_0_#1018280D] w-fit p-2.5">
                        <DefaultFileIcon />
                    </div>
                    <p className="text-14px400 text-gray-600 pt-3.5">
                        <span className="text-14px600 text-blue-700">Click to upload</span>{" "}
                        or drag and drop
                    </p>
                    <p className="text-14px400 text-gray-600 pt-1">
                        DOCX,XLSX,PPTX və ya PDF (max. 20 mb)
                    </p>
                </div>
            </div>
            {hasMethods && handleError(name, methods) ? (
                <span role="alert" className="text-error-600">
                    {handleError(name, methods)}
                </span>
            ) : null}
            {files.map((file) => (
                <div key={file.id} className="border p-3 border-[#EAECF0] rounded-2xl">
                    <div className="flex justify-between items-center">
                        <div className="flex gap-x-3.5 items-center">
                            <DocumentIcon fileFormat={getFileType(file.name)} size={30} />
                            <div className="flex flex-col">
                                <div className="font-medium">{file.name}</div>
                                <div className="text-xs text-gray-500">
                                    {Math.round(file.size / 1024)} KB
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 items-center">
                            {file.isLoading && (
                                <div className="text-yellow-600 text-sm">% {file.progress}</div>
                            )}
                            {file.progress == 100 && (
                                <>
                                    {/* <button
                                        onClick={() => previewFile(file.url)}
                                        disabled={file.isLoading}
                                        className={`px-3 py-1 rounded ${file.isLoading
                                            ? "bg-gray-200 cursor-not-allowed"
                                            : "bg-blue-100"
                                            }`}
                                    >
                                        Aç
                                    </button> */}
                                    <button
                                        onClick={() => removeFile(file.id)}
                                        className="cursor-pointer"
                                    >
                                        <RemoveIcon />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    <div
                        className={`w-full bg-gray-200 h-2 rounded mt-2 transition-all
            ${file.progress >= 100 ? "hidden" : "block"}`}
                    >
                        <div
                            className="bg-blue-600 h-2 rounded transition-all"
                            style={{ width: `${file.progress}%` }}
                        ></div>
                    </div>
                </div>
            ))}
            {error && (
                <span role="alert" className="text-error-600">
                    {error}
                </span>
            )}
        </div>
    );
};

export default MultipleFileUpload;
