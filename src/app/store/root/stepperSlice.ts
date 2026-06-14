import { createSlice } from "@reduxjs/toolkit";
import { StepperSliceType } from "./root.type";

const initialState: StepperSliceType = {
  activeStep: 1,
  steps: [],
};

export const stepperSlice = createSlice({
  name: "stepper",
  initialState,
  reducers: {
    addStep: (state, action) => {
      const steps = Array.isArray(action.payload)
        ? action.payload
        : [action.payload];

      steps.forEach((step, index) => {
        state.steps.push({
          ...step,
          active: state.steps.length + index + 1 === state.activeStep
        });
      });
    },
    nextStep: (state) => {
      if (state.activeStep < state.steps.length) {
        state.activeStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.activeStep > 1) {
        state.activeStep -= 1;
      }
    },
    resetActiveStep: (state) => {
      state.activeStep = 1
    }
  },
});

export const { addStep, nextStep, prevStep, resetActiveStep } = stepperSlice.actions;
export default stepperSlice.reducer;

