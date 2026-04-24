import { createSlice } from "@reduxjs/toolkit";

let counterSlice = createSlice({
    name: "counter",
    initialState: {
        count: 1
    },
    reducers: {
        increment: (state) => { state.count++ },
        decrement: (state) => { state.count-- },
        incrementByValue: (state,action) => {
            state.count += Number(action.payload)
        },
        decrementByValue: (state,action) => {
            state.count -= Number(action.payload)
        }
    }
})

export let { increment, decrement, incrementByValue, decrementByValue} = counterSlice.actions;

export default counterSlice.reducer;