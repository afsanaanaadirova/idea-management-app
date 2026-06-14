import { GetApplierInfoByEmailResDTO } from "../res_dto/get_applier_info_by_email.res_dto";

export const GetApplierInfoByEmailMapper = {
  resDtoToModel: (
    dto: GetApplierInfoByEmailResDTO,
  ): GetApplierInfoByEmailResDTO => {
    return {
      success: dto.success,
      data: {
        name: dto.data.name,
        surname: dto.data.surname,
        patronymic: dto.data.patronymic,
      },
      message: dto.message,
      error: dto.error,
      errorCode: dto.errorCode,
    };
  },
};
