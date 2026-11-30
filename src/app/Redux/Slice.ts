import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type activeTab='Alpha'|'Beta'|'Gamma'
export const tabList:activeTab[]=['Alpha','Beta','Gamma'];

interface TabState{
currentTab:activeTab,
currentIndex:number
}
export const initialTabState:TabState={
    currentTab:'Alpha',
    currentIndex:0
}

export const tabSlice=createSlice({
    name:'tabSlice',
    initialState:initialTabState,
    reducers:{
        switchTab:(
            state:TabState,
            action:PayloadAction<{Tab:activeTab,index:number}>
        )=>{
            state.currentTab=action.payload.Tab;
            state.currentIndex=action.payload.index;
        }
    }
})
export const {switchTab}=tabSlice.actions;
export const tabReducer=tabSlice.reducer;