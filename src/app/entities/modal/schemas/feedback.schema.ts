import * as z from "zod/mini";

export const feedbackLeaderSchema = z.object({
    comment: z.string().check(z.minLength(1, "Doldurulmalıdır")),
    mark: z.optional(z.number()),
})

export const feedbackApproverSchema = z.object({
    comment: z.string().check(z.minLength(1, "Doldurulmalıdır")),
    mark: z.nullable(z.optional(z.number())),
})

export const feedbackOperatorSchema = z.object({
    comment: z.string().check(z.minLength(1, "Doldurulmalıdır"))
})

export const feedbackReEvaluateSchema = z.object({
    mark: z.number().check(z.minimum(0.5, "Qiymət seçilməlidir")),
})


// export const feedbackLeaderModalSchema = z.partial(feedbackLeaderSchema);
export const feedbackLeaderModalSchema = feedbackLeaderSchema;

// export const feedbackOperatorModalSchema = z.partial(feedbackOperatorSchema);
export const feedbackOperatorModalSchema = feedbackOperatorSchema;


// export const feedbackApproverModalSchema = z.partial(feedbackApproverSchema);
export const feedbackApproverModalSchema = feedbackApproverSchema;

export const feedbackReEvaluateModalSchema = feedbackReEvaluateSchema;
