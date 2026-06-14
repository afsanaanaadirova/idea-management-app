export type AppealCriterionLeaderType = {
    criterionId: number;
    name: string;
    description: string;
    leaderEvaluate: boolean;
    applicant: {
        appealCriterionTypeId: number;
        appealCriterionType: string;
        value: string | null;
    } | null;
    leader: {
        appealCriterionTypeId: number;
        appealCriterionType: string;
        value: string | null;
    } | null;
}

export type AppealCriterionConfirmatoryType = {
    userId: number;
    fullName: string;
    roleName: string;
}