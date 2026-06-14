import { z } from "zod";
import { SIMASchema } from "../schemas/SIMA.schema";

export type SIMAResDTO = z.infer<typeof SIMASchema>