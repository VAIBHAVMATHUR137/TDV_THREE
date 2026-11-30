import { configureStore } from "@reduxjs/toolkit";
import { tabReducer } from "./Slice";

export const store=configureStore({
    reducer:{
        tab:tabReducer
    }
   
})
export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch