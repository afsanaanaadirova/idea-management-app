
export type NestedComment = {
    id?: string | number;
    text: string;
    date: string;
};

export type CommentProps = {
    id: number,
    userId: number,
    author: string;
    text: string;
    date: string;
    rating: number | null;
    roleId: number;
    nestedComments: NestedComment[] | undefined;
    className: string;
};

export type CommentVMType = {
    rating: number | null;
    userId: number;
    nestedComments?: NestedComment[];
};