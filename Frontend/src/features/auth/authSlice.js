import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null
};

export const authReducer = createSlice({
    name: "auth",
    initialState,
    reducers: {}
})

export default authReducer.reducer;