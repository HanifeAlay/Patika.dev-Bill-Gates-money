import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    balance: 100000000000,
    cart: {},
};

const shopSlice = createSlice ({
    name: "shop",
    initialState,
    reducers: {
        buyProduct: (state, action) => {
            const {id, price} = action.payload;

            if (state.balance < price)
                return; //Bakiye yetmiyorsa alma

            state.balance -= price;
            state.cart[id] = (state.cart[id] || 0) + 1;
        },

        sellProduct: (state, action) => {
            const {id, price} = action.payload;

            if (!state.cart[id]) return; // yoksa satma

            state.balance += price;
            state.cart[id] -= 1;

            if(state.cart[id] === 0) {
                delete state.cart[id];  // sıfır olursa temizle 
            }
        },
    }
});

export const { buyProduct, sellProduct } = shopSlice.actions;
export default shopSlice.reducer;