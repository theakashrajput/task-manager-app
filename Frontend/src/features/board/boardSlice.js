import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    boards: ["Personal", "Work"],
};

export const boardReducer = createSlice({
    name: "board",
    initialState,
    reducers: {
        addBoard: (state, action) => {
            state.boards.push(action.payload);
        },
        removeBoard: (state, action) => {
            state.boards = state.boards.filter(b => b !== action.payload);
        },
    }
});

export const {addBoard, removeBoard} = boardReducer.actions;
export default boardReducer.reducer;