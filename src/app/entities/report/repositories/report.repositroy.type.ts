import { ExportTopOrganisationModel } from "../models/export_top_organisation.model";
import { RatingGetIdeaModel } from "../models/rating_get_idea.model";
import { ReportsGetAllModel } from "../models/report_get_all.model";
import { TopOrganisationModel } from "../models/top_organisation.model";

export type ReportRepositoryType = {
    reportGetAll(query: string): Promise<ReportsGetAllModel>;
    topOrganisation(query: string): Promise<TopOrganisationModel[]>;
    exportTopOrganisation(query: string): Promise<ExportTopOrganisationModel>;
    ratingGetIdea(query: string): Promise<RatingGetIdeaModel[]>;
} 
