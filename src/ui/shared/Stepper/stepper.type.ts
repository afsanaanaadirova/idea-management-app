import { HTMLAttributes, ReactNode } from "react";

export type StepperType = {
  className?: string;
  state: Record<string, number | boolean | string>;
  setSteps: (
    hasStep: {
      id: number;
      label: string;
      isActive: boolean;
      isBackActive: boolean;
    }[]
  ) => void;
  steps: {
    id: number;
    label: string;
    isActive: boolean;
    isBackActive: boolean;
  }[];
  handleStepperContent: () => ReactNode;
  stepsProps?: HTMLAttributes<HTMLElement>[];
};

export type StepperVMType = Pick<StepperType, "state" | "steps" | "setSteps">;
