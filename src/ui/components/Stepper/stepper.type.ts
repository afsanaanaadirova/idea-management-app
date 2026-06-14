export type Step = {
  id: number;
  title: string;
  text?: string;
  active?: boolean;
};
export type StepperType = {
  steps: Step[];
  activeStep: number;
};
