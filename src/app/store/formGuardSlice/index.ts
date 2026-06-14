import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FormGuardState } from "./form_guard.type";

const initialState: FormGuardState = {
  isDirty: false,
};

const formGuardSlice = createSlice({
  name: "formGuard",
  initialState,
  reducers: {
    setDirty(state, action: PayloadAction<boolean>) {
      state.isDirty = action.payload;
    },
    resetForm(state) {
      state.isDirty = false;
    },
  },
});

export const { setDirty, resetForm } = formGuardSlice.actions;
export default formGuardSlice.reducer;
