import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: 'counter',
    initialState: {value: 0},
    reducers: {
        increament(state) {
            state.value += 1
        },
        
        decreament(state) {
            state.value -= 1
        },

        increamentBy(state, action) {
            state.value += action.payload
        }
    }
});


export const {increament, decreament, increamentBy} = counterSlice.actions
export default counterSlice.reducer