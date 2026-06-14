export type RatingModel = {
  id: number,
  mainId: number,
  applierFullName: string;
  organisationName: string;
  organisationId:number;
  ideaCount: number;
};

export type ReportsGetAllModel = {
  ratings: RatingModel[];
  pageIndex: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  pageSize: number;
};
