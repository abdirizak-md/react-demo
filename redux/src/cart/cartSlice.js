import {createSlice} from '@reduxjs/toolkit'


const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [], // id name price
        total: 0
    },


    reducers: {
        addItem(state, action) {
            const item = action.payload; // id name price

            const existingItem = state.items.find((i) => i.id === item.id);

            if (existingItem) {
                existingItem.qty += 1
            } else {
                state.items.push({...item, qty: 1})
            }

            state.total += item.price
        },


        removeItem(state, action) {
            const id = action.payload;
            const item = state.items.find((i) => i.id === id);

            if(!item) return;

            state.total -= item.price * item.qty;
            state.items = state.items.filter((i) => i.id !== id);
        },


        increaseQty(state, action) {
            const id = action.payload;
            const item = state.items.find((i) => i.id === id)

            if (item) {
                item.qty += 1;
                state.total += item.price
            }
        },

        decreaseQty(state, action) {
            const id = action.payload;
            const item = state.items.find((i) => i.id === id);

            if(!item) return;

            item.qty -= 1;
            state.total -= item.price;

            if(item.qty === 0) {
                state.items = state.items.filter((i) => i.id !== id);
            }
        }
    }
});


export const  {addItem, removeItem, decreaseQty, increaseQty} = cartSlice.actions;

export default cartSlice.reducer;
