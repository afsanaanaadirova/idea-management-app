export type ApplierInfoByEmailModel = {
  success: boolean;
  data: {
    name: string;
    surname: string;
    patronymic: string;
  };
  message: string | null;
  error: string | null;
  errorCode: number | null;
};
