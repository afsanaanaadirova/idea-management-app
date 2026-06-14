// mappers/update_comment.mapper.ts
import { CommentMarkUpdateModel } from "../models/comment_mark_update.model";

export const commentMarkUpdateMapper = {
    modelToReqDto: (model: CommentMarkUpdateModel): FormData => {
        const formData = new FormData();
        
        // null yoxlaması
        if (model.mark !== null && model.mark !== undefined) {
            formData.append('mark', model.mark.toString());
        }
        
        return formData;
    },
};