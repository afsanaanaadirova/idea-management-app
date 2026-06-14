import { FileFormatType } from "@/ui/shared/DocumentIcon/document_icon.type";

export const getFileType = (fileFormat: string = 'pdf') => {
    const type = fileFormat.split('/');
    const extentionFileFormat = type.length > 1 ? type[1] : fileFormat
    return extentionFileFormat as FileFormatType;
}