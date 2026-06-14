import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HeaderSliceType, UserInformationType } from "./root.type";


const initialState: HeaderSliceType = {
    title: null,
    breadcrumbs: null,
    userInformation: null
}
export const headerSlice = createSlice({
    name: "header",
    initialState,
    reducers: {
        setHeaderContent: (state, action: PayloadAction<Pick<HeaderSliceType, "title" | "breadcrumbs">>) => {
            state.title = action.payload.title || null;
            state.breadcrumbs = action.payload.breadcrumbs || null;
        },
        setUserInformation: (state, action: PayloadAction<UserInformationType>) => {
            state.userInformation = action.payload;
        },
    },
});

export const { setHeaderContent, setUserInformation} = headerSlice.actions
export default headerSlice.reducer