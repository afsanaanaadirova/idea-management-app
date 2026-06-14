import { exportTopOrganisationMapper } from "../mappers/export_top_organisation.mapper";
import { ratingGetIdeaMapper } from "../mappers/rating_get_idea.mapper";
import { reportGetAllMapper } from "../mappers/report_get_all.mapper";
import { topOrganisationMapper } from "../mappers/top_organisation.mapper";
import { exportTopOrganisationService } from "../services/export_top_organisation.service";
import { ratingGetIdeaService } from "../services/rating_get_idea.service";
import { reportGetAllService } from "../services/report_get_all.service";
import { topOrganisationService } from "../services/top_organisation.service";
import { ReportRepositoryType } from "./report.repositroy.type";

const ReportRepository: ReportRepositoryType = {
    async reportGetAll(query) {
        const reports = await reportGetAllService(query);
        return reportGetAllMapper.resDtoToModel(reports);
    },
    async topOrganisation(query) {
        const topOrganisation = await topOrganisationService(query);
        return topOrganisationMapper.resDtoToModel(topOrganisation);
    },
     async exportTopOrganisation(query) {
        const exportTopOrganisation = await exportTopOrganisationService(query);
        return exportTopOrganisationMapper.resDtoToModel(exportTopOrganisation);
    },
      async ratingGetIdea(query) {
        const ratingGetIdea = await ratingGetIdeaService(query);
        return ratingGetIdeaMapper.resDtoToModel(ratingGetIdea);
    },
};

export default ReportRepository;
