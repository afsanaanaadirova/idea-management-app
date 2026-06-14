// mappers/update_comment.mapper.ts
import { IdeaVerifyModel } from "../models/idea_verify.model";
import { IdeaVerifySchemaReqDTO } from "../req_dto/idea_verify.req_dto";

export const ideaVerifyMapper = {
  modelToReqDto: (model: IdeaVerifyModel): IdeaVerifySchemaReqDTO => {
    return {
      appealId: model.appealId,
      code: model.code,
    };
  },
};
