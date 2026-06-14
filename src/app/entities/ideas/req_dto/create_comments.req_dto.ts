import { z } from "zod";
import { createCommentSchema } from "../schemas/create_comment.schema";

export type CreateCommentReqDTO = z.infer<typeof createCommentSchema>