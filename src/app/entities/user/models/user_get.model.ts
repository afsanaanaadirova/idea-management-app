export type UserGetModel = {
  id: number;
  fullName: string;
  roles: {
    roleName: string;
  }[];
  active: boolean;
};

export type UserListModel = {
  users: UserGetModel[];
  pageIndex: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  pageSize: number;
};
