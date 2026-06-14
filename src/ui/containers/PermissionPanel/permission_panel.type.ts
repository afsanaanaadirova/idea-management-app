export type PermissionPanelType = {
  userId: number;
  open: boolean;
  setOpen: (value: boolean) => void;
};
export type PermissionPanelDataTitle = {
  pin: string;
  status: boolean;
  roles: {
    id: number;
  }[];
};
