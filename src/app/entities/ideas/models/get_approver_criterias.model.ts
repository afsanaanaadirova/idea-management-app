export type ApproverCriteriasModel = {
    criterionId: number,
    name: string,
    description: string,
    value: string | null,
    isApplicant: boolean,
    isLeader: boolean
}