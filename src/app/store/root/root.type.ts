import { BreadCrumbType } from "@/ui/shared/Breadcrumbs/breadcrumbs.type";

export type HeaderSliceType = {
  title?: string | null;
  breadcrumbs?: BreadCrumbType[] | null;
  userInformation?: UserInformationType | null;
};

export type UserInformationType = {
  name: string;
  surname: string;
  patronymic: string;
  position: string;
};

export type Step = {
  id: number;
  title: string;
  text?: string;
  active?: boolean;
};

export type StepperSliceType = {
  activeStep: number;
  steps: Step[];
};
