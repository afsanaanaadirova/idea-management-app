

export type CommentData = {
    id: number;
    parentId: number | null;
    author: string;
    mark: number | null;
    createdAt: string;
    comment: string;
};

export type RatingContainerProps = {
    totalRating?: number;
    comments: CommentData[] | undefined | null;
    ideaStatus: number
};
