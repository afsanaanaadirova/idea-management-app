import { ChangeEvent, useEffect, useState } from "react";
import { FieldValues, useFormContext, UseFormReturn } from "react-hook-form";
import { ListFileUploadVMType } from "./listFileUpload.type";

export const ListFileUploadVM = ({
    name,
    value,
    onChange,
}: ListFileUploadVMType) => {
    const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
    const hasMethods = methods && methods.formState;
    const mainValue = hasMethods ? methods.getValues(name) : value;
    const [uploadedFile, setUploadedFile] = useState<File[]>([]);

    const handleChangeFile = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setUploadedFile((files) => (files ? [...files, ...newFiles] : newFiles));
            uploadedFile
                ? onChange([...uploadedFile, ...newFiles])
                : onChange(newFiles);
        }
    };

    const handleRemoveFile = (file: File) => {
        const updatedFiles = uploadedFile.filter((f) => f !== file);
        setUploadedFile(updatedFiles);
        onChange(updatedFiles);
    };

    const handlePreviewFile = (file: File) => {
        window.open(URL.createObjectURL(file), "_blank");
    };

    useEffect(() => {
        setUploadedFile(mainValue);
    }, [mainValue]);

    return {
        register: methods.register,
        errors: methods.formState.errors,
        uploadedFile,
        handleChangeFile,
        handleRemoveFile,
        handlePreviewFile,
    };
};
