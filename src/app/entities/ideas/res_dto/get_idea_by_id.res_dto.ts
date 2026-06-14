import { z } from "zod";
import { IdeaDetailSchema } from "../schemas/get_idea_by_id.schema";

export type IdeaDetailResDTO = z.infer<typeof IdeaDetailSchema>