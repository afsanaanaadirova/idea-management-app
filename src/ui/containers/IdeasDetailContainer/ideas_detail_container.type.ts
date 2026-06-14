export type DataType = {
  id: number;
  organizationName: string;
  topic: string;
  text: string;
  fullname: string;
  appliedDate: string;
  email: string;
  status: string | number;
  statusId: number;
};

export type DecodedToken = {
  UserId: number;
};
