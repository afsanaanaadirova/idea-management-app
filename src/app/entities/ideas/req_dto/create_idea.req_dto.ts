import { z } from "zod";
import { createIdeaSchema } from "../schemas/create_idea.schema";

export type CreateIdeaReqDTO = z.infer<typeof createIdeaSchema>