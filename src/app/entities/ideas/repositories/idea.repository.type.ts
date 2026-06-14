import { CommentMarkUpdateModel } from "../models/comment_mark_update.model";
import { CreateCommentModel } from "../models/create_comment.model";
import { CreateIdeaModel } from "../models/create_idea.model";
import { EvaulateCriteriaModel } from "../models/evaulate_criteria.model";
import { IdeasResponseModel } from "../models/get_all_ideas_model";
import { ApplierInfoByEmailModel } from "../models/get_applier_info_by_email.model";
import { ApproverCriteriasModel } from "../models/get_approver_criterias.model";
import { IdeaDetailResponseModel } from "../models/get_idea_by_id_model";
import { IdeaVerifyModel } from "../models/idea_verify.model";
import { changeIdeaStatusReqDTO } from "../req_dto/change_idea_status.req_dto";

export type IdeaRepositoryType = {
  GetAllIdeas(query: string): Promise<IdeasResponseModel>;
  GetIdeaById(query: number): Promise<IdeaDetailResponseModel>;
  changeIdeaStatus(id: number, data: changeIdeaStatusReqDTO): Promise<any>;
  GetApproverCriterias(query: string): Promise<ApproverCriteriasModel[]>;
  createComment(data: CreateCommentModel): Promise<unknown>;
  updateCommentMark(id: number, data: CommentMarkUpdateModel): Promise<unknown>;
  evaulateCriteria(id: number, data: EvaulateCriteriaModel): Promise<unknown>;
  createIdea(data: CreateIdeaModel): Promise<unknown>;
  ideaVerify(data: IdeaVerifyModel): Promise<unknown>;
  getApplierInfoByEmail(query: string): Promise<ApplierInfoByEmailModel>;
};
