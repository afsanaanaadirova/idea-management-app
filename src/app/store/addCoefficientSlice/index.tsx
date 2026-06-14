import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AddCoefficientType } from "./add_coefficient.type";

const initialState: AddCoefficientType = {
    startDate: "",
    endDate: "",
    calculationType: null,
    coefficientRate: null,
    deficitRate: null,
    code: null,
};

export const addCoefficientSlice = createSlice({
    name: "addCoefficient",
    initialState,
    reducers: {
        setCoefficient: (state, action: PayloadAction<AddCoefficientType>) => {
            Object.assign(state, action.payload);
        },
        setCoefficientReset: () => initialState,
    },
});

export const { setCoefficient, setCoefficientReset } = addCoefficientSlice.actions;
export default addCoefficientSlice.reducer;
