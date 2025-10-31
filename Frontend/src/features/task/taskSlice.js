import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null
};

export const taskReducer = createSlice({
    name: "task",
    initialState,
    reducers: {}
})  

export default taskReducer.reducer;