import { changeIdeaStatusReqDTO } from "../req_dto/change_idea_status.req_dto";

export const changeIdeaStatusMapper = {
  reqDtoToModel: (data: changeIdeaStatusReqDTO) => {
    return {
      appealStatusId: data.appealStatusId,
      text: data.text,
    };
  },
};
