import { CreateCommentModel } from "../models/create_comment.model";
import { CreateCommentReqDTO } from "../req_dto/create_comments.req_dto";

export const createCommentMapper = {
  modelToReqDto: (model: CreateCommentModel): CreateCommentReqDTO => {
    return {
      parentId: model.parentId ?? null,
      appealId: model.appealId,
      comment: model.comment,
      mark: model.mark ?? null,
    };
  },
};
