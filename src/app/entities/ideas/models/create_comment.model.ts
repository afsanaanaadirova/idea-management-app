export type CreateCommentModel = {
  parentId: number | null,
  appealId: number,
  comment: string,
  mark: number | null
};
