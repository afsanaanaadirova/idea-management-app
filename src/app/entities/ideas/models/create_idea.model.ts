import z from "zod";
import { createIdeaSchema } from "../schemas/create_idea.schema";

export type CreateIdeaModel = z.infer<typeof createIdeaSchema>;