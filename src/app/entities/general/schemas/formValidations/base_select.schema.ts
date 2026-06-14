import { z } from "zod";

export const baseSelectSchema = (
    message = "Məlumat daxil edilməsi tələb olunur"
) =>
    z
        .number()
        .nullable()
        .refine((val) => val, { message });

export const baseObjectSelectSchema = (
    message = "Məlumat daxil edilməsi tələb olunur"
) =>
    z
        .object({
            id: z.number().nullable(),
            name: z.string(),
        })
        .nullable()
        .refine((val) => val !== null && val.id !== null, { message });

export const baseMultipleSelectSchema = (
    message = "Məlumat daxil edilməsi tələb olunur"
) =>
    z
        .array(z.number())
        .nullable()
        .refine((val) => val && val.length > 0, {
            message,
        });
