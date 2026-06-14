import { z } from "zod";
import { IdeasSchema } from "../schemas/get_all_ideas.schema";

export type IdeasResDTO = z.infer<typeof IdeasSchema>