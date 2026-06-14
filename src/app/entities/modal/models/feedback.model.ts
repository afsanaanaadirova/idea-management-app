export type FeedbackModelLeader = {
  comment: string;
  mark?: number | undefined;
};

export type FeedbackModelReEvaluate = {
  mark: number;
};

export type FeedbackModelOperator = {
  comment: string;
};

export type FeedbackModelApprover = {
  comment: string;
  mark?: number | undefined | null;
};
