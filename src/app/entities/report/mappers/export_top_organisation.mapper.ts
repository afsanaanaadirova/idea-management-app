import { ExportTopOrganisationModel } from "../models/export_top_organisation.model";
import { ExportTopOrganisationResDTO } from "../res_dto/export_top_organisation.res_dto";

export const exportTopOrganisationMapper = {
    resDtoToModel: (dto: ExportTopOrganisationResDTO): ExportTopOrganisationModel => {
        const item = dto.data;

        const byteCharacters = atob(item.content);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: item.contentType });
        
        const blobUrl = window.URL.createObjectURL(blob);

        return {
            fileName: item.fileName,
            blobUrl: blobUrl, 
            contentType: item.contentType
        };
    },
};