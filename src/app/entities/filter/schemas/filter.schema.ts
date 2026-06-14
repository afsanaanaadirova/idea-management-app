import * as z from "zod/mini";

export const filterSchema = z.object({
    tin: z.string(),
    appealId: z.string(),
    permit: z.string(),
    permitYear: z.nullable(z.number()),
    startDate: z.string(),
    endDate: z.string(),
})

export const tableFilterSchema = z.object({
    name: z.string(),
    surname: z.string(),
    email: z.string(),
    appliedDate: z.string(),
    organization: z.nullable(z.number()),
    appealStatus: z.nullable(z.number()),
})

export const coefficientTableFilterSchema = z.object({
    code: z.nullable(z.number()),
    coefficientRate: z.nullable(z.number()),
    calculationType: z.nullable(z.number()),
    startDate: z.string(),
    endDate: z.string()
})

export const optionalFilterSchema = z.partial(filterSchema);

export const IdeasTableFilterSchema = z.partial(tableFilterSchema);

export const damagedPermitsTableFilterSchema = z.partial(tableFilterSchema);

export const coefficientsTableFilterSchema = z.partial(coefficientTableFilterSchema);

export const checkFormSchema = z.object({
    check: z.boolean()
})


