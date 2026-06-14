export type UserUpdateRoleFormModel = {
  role: number | null;
};

export type UserUpdateRoleResponseModel = {
  token: string;
  expiration: string;
};