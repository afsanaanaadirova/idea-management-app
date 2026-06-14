import { z } from "zod";
import { ratingGetIdeaSchema } from "../schemas/rating_get_idea.schema";

export type RatingGetIdeaResDTO = z.infer<typeof ratingGetIdeaSchema>
