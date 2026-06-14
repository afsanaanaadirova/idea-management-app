import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    showSidebar: true,
};

export const mobileScreenChangeSlice = createSlice({
    name: "mobileScreenChange",
    initialState,
    reducers: {
        toggleSidebarView: (state) => {
            state.showSidebar = !state.showSidebar; 
        },
        
        setSidebarView: (state, action) => {
            state.showSidebar = action.payload; 
        },

        resetSidebarView: (state) => {
            state.showSidebar = initialState.showSidebar; 
        },
    },
});

export const { toggleSidebarView, setSidebarView, resetSidebarView } = mobileScreenChangeSlice.actions;

export default mobileScreenChangeSlice.reducer;