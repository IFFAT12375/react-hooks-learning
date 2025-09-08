import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 10,
};

export const mathSlice = createSlice({
    name: 'math',
    initialState,
    reducers: {
        divide: (state, action) => {
            // Prevent division by zero
            if (action.payload !== 0) {
                state.value /= action.payload;
            }
        },
        setValue: (state, action) => {
            state.value = action.payload;
        },
    },
});

export const { divide, subtract, setValue } = mathSlice.actions;
export default mathSlice.reducer;