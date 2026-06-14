export type AppealStatusModel = {
    userName: string;
    appealStatusName: string;
    text: string;
    createdAt: string;
};

export type ApplicationModel = {
    id: number;
    token: string;
    fileUrl: string;
    appealFileTypeId: number;
};

export type ContractModel = {
    id: number;
    token: string;
    fileUrl: string;
    appealFileTypeId: number;
};

export type IdeaFilesModel = {
    id: number;
    token: string;
    name: string;
    fileUrl: string;
    appealFileTypeId: number;
    appealFileType: string;
};

export type CommentModel = {
    id: number;
    parentId: number | null;
    createdAt: string;
    author: string;
    userId: number;
    comment: string;
    mark: number | null;
    roleId: number;
};

export type IdeaDetailModel = {
    id: number;
    appliedDate: string;
    fullname: string;
    organizationName: string;
    topic: string;
    text: string;
    email: string;
    status: string;
    statusId: number;
    roleId: number;
    ideaFiles: IdeaFilesModel[] | null;
    comments: CommentModel[] | null;
    appealCriterionValue: string;
    appealStatuses: AppealStatusModel[] | null;
    appealCriterionsForLeader: AppealCriterionForLeaderModel[] | null;
    appealCriterionForConfirmatories: AppealCriterionForConfirmatoryModel[] | null;
}
export type AppealCriterionForLeaderModel = {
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

export type AppealCriterionForConfirmatoryModel = {
    userId: number;
    fullName: string;
    roleName: string;
}

export type IdeaDetailResponseModel = {
    success: boolean;
    data: IdeaDetailModel;
    message: string | null;
    error: string | null;
    errorCode: number | null;
};
