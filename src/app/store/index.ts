import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import headerReducer from './root/headerSlice';
import stepperReducer from './root/stepperSlice';
import modalReducer from "./modalSlice"
import mobileScreenChangeReducer from "./mobileScreenChange"
import formGuardReducer from './formGuardSlice';
import addCoefficientReducer from "./addCoefficientSlice"

export const store = configureStore({
  reducer: {
    header: headerReducer,
    stepper: stepperReducer,
    modal: modalReducer,
    mobileScreenChange: mobileScreenChangeReducer,
    formGuard: formGuardReducer,
    addCoefficient: addCoefficientReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

setupListeners(store.dispatch);
