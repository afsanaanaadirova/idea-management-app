import { z } from "zod";
import { ideaVerifySchema } from "../schemas/idea_verify.schema";

export type IdeaVerifySchemaReqDTO = z.infer<typeof ideaVerifySchema>