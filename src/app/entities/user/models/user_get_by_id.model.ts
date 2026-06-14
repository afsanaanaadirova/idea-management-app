export type UserGetByIdModel = {
  data: {
    pin: string;
    fullName: string;
    status: boolean;
    organisationId: number;
    roleIds: {
      id: number;
    }[];
  };
};
