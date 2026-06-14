import { z } from "zod";

export const AppealStatusSchema = z.object({
    userName: z.string(),
    appealStatusName: z.string(),
    text: z.string(),
    createdAt: z.string(),
});

export const CommentSchema = z.object({
    id: z.number(),
    parentId: z.number().nullable(),
    comment: z.string(),
    createdAt: z.string(),
    author: z.string(),
    userId: z.number(),
    mark: z.number().nullable(),
    roleId: z.number()
});


export const IdeaFilesSchema = z.object({
    id: z.number(),
    token: z.string(),
    name: z.string(),
    fileUrl: z.string(),
    appealFileTypeId: z.number(),
    appealFileType: z.string(),
});

export const AppealCriterionForLeaderSchema = z.object({
    criterionId: z.number(),
    name: z.string(),
    description: z.string(),
    leaderEvaluate: z.boolean(),
    applicant: z.object({
        appealCriterionTypeId: z.number(),
        appealCriterionType: z.string(),
        value: z.string().nullable(),
    }).nullable(),
    leader: z.object({
        appealCriterionTypeId: z.number(),
        appealCriterionType: z.string(),
        value: z.string().nullable(),
    }).nullable(),
});

export const AppealCriterionForConfirmatorySchema = z.object({
    userId: z.number(),
    fullName: z.string(),
    roleName: z.string(),
});

export const IdeaDetailSchema = z.object({
    success: z.boolean(),
    data: z.object({
        id: z.number(),
        createdAt: z.string(),
        applierFullName: z.string(),
        organisationName: z.string(),
        topic: z.string(),
        text: z.string(),
        email: z.string().email(),
        statusName: z.string(),
        statusId: z.number(),
        roleId: z.number(),
        ideaFiles: z.array(IdeaFilesSchema).nullable(),
        comments: z.array(CommentSchema).nullable(),
        appealStatuses: z.array(AppealStatusSchema).nullable(),
        averageMark: z.string(),
        appealCriterionsForLeader: z.array(AppealCriterionForLeaderSchema).nullable(),
        appealCriterionForConfirmatories: z.array(AppealCriterionForConfirmatorySchema).nullable(),
    }),
    message: z.string().nullable(),
    error: z.string().nullable(),
    errorCode: z.number().nullable(),
});
