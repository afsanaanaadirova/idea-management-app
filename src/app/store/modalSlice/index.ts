import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ModalSliceType } from "./modal.type";

const modalState: ModalSliceType = {
    isOpen: false,
    type: null,
    className: "",
    description: "",
    title: "",
    buttonText: "",
    formData: null,
    loading:false
}

export const modalSlice = createSlice({
    name: "modal",
    initialState: modalState,
    reducers: {
        setModal: (state, action: PayloadAction<ModalSliceType>) => {
            Object.assign(state, action.payload);
        },
        setResetModal: (state) => {
            Object.assign(state, modalState); 
        }
    }
})
export const { setModal, setResetModal } = modalSlice.actions;


export default modalSlice.reducer;
