import { configureStore } from "@reduxjs/toolkit";
import reducer from "./cart/cartSlice";
import counterSlicer from "./counterSlicer";

export const store = configureStore({
    reducer: {
        cart: reducer,
        counter: counterSlicer
    }
})