import { IdeasMapper } from "../mappers/get_all_ideas.mapper";
import { IdeaDetailMapper } from "../mappers/get_idea_by_id.mapper";
import { changeIdeaStatusService } from "../services/change_idea_status.service";
import { GetAllIdeasService } from "../services/get_all_ideas.service";
import { GetIdeaByIdService } from "../services/get_idea_by_id.service";
import { changeIdeaStatusMapper } from "../mappers/change_idea_status.mapper";
import { createCommentMapper } from "../mappers/create_comment.mapper";
import { createCommentService } from "../services/create_comment.service";
import { createIdeaMapper } from "../mappers/create_idea.mapper";
import { createIdeaService } from "../services/create_idea.service";
import { CommentMarkUpdateModel } from "../models/comment_mark_update.model";
import { commentMarkUpdateMapper } from "../mappers/update_comment.mapper";
import { commentUpdateService } from "../services/comment_update.service";
import { IdeaRepositoryType } from "./idea.repository.type";
import { EvaulateCriteriaModel } from "../models/evaulate_criteria.model";
import { evaulateCriteriaMapper } from "../mappers/evaulate_criteria.mapper";
import { EvaulateCriteriaService } from "../services/evaulate_criterion.service";
import { ideaVerifyMapper } from "../mappers/idea_verify.mapper";
import { ideaVerifyService } from "../services/idea_verify.service";
import { GetApproverCriteriasService } from "../services/get_approver_criterias.service";
import { ApproverCriteriasMapper } from "../mappers/get_approver_criterias.mapper";
import { GetApplierInfoByEmailService } from "../services/get_applier_info_by_email.service";
import { GetApplierInfoByEmailMapper } from "../mappers/get_applier_info_by_email.mapper";

export const IdeasRepository: IdeaRepositoryType = {
  async GetAllIdeas(query: string) {
    const response = await GetAllIdeasService(query);
    const data = IdeasMapper.resDtoToModel(response);
    return data;
  },

  async GetApproverCriterias(query: string) {
    const response = await GetApproverCriteriasService(query);
    const data = ApproverCriteriasMapper.resDtoToModel(response);
    return data;
  },

  async GetIdeaById(id: number) {
    const response = await GetIdeaByIdService(id);
    const data = IdeaDetailMapper.resDtoToModel(response);
    return data;
  },

  async updateCommentMark(id: number, data: CommentMarkUpdateModel) {
    const mapped = commentMarkUpdateMapper.modelToReqDto(data);
    return await commentUpdateService(id, mapped);
  },

  async evaulateCriteria(id: number, data: EvaulateCriteriaModel) {
    const mapped = evaulateCriteriaMapper.modelToReqDto(data);
    return await EvaulateCriteriaService(id, mapped);
  },

  async changeIdeaStatus(id, data) {
    const mapped = changeIdeaStatusMapper.reqDtoToModel(data);
    return await changeIdeaStatusService(
      id,
      mapped.appealStatusId,
      mapped.text,
    );
  },
  async createComment(data) {
    const mapped = createCommentMapper.modelToReqDto(data);
    return await createCommentService(mapped);
  },
  async createIdea(data) {
    const formData = createIdeaMapper.modelToFormData(data);
    return await createIdeaService(formData);
  },

  async ideaVerify(data) {
    const mapped = ideaVerifyMapper.modelToReqDto(data);
    return await ideaVerifyService(mapped);
  },
  async getApplierInfoByEmail(query: string) {
    const response = await GetApplierInfoByEmailService(query);
    const data = GetApplierInfoByEmailMapper.resDtoToModel(response)
    return data;
  },
};
