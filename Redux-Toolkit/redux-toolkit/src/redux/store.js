import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './features/counter/counterSlice.js';
import mathReducer from './features/math/mathSlice.js';

export const store = configureStore ({
    reducer: {
        counter: counterSlice, // Add the counter slice reducer here
        math: mathReducer, // Add the math slice reducer here
    },
});