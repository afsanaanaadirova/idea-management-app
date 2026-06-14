import { ReportsGetAllModel } from "../models/report_get_all.model";
import { ReportGetAllResDTO } from "../res_dto/report_get_all.res_dto";

export const reportGetAllMapper = {
  resDtoToModel: (dto: ReportGetAllResDTO): ReportsGetAllModel => {
    return {
      ratings: dto.data.ratings.map((item) => ({
        id: item.rowNumber,
        mainId: item.mainId,
        applierFullName: item.applierFullName,
        organisationId: item.organisationId,
        organisationName: item.organisationName,
        ideaCount: item.ideaCount,
      })),
      pageIndex: dto.data.pageIndex,
      totalPages: dto.data.totalPages,
      totalCount: dto.data.totalCount,
      hasPreviousPage: dto.data.hasPreviousPage,
      hasNextPage: dto.data.hasNextPage,
      pageSize: dto.data.pageSize,
    };
  },
};
