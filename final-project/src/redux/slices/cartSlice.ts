import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductModel } from "../../models/ProductModel";

export const cartSlice = createSlice({
    name: 'cartSlice',
    initialState: { cartDetails: [] as ProductModel[], totalAmount: 0 },
    reducers: {
        addToCart: (state, action: PayloadAction<ProductModel>) => {
            const exists = state.cartDetails.some(item => item.id === action.payload.id);
            if (!exists) {
                state.cartDetails.push(action.payload);
                state.totalAmount += action.payload.price
            }
        },
        removeFromCart: (state, action: PayloadAction<ProductModel>) => {
            state.cartDetails = state.cartDetails.filter(item => item.id !== action.payload.id);
            state.totalAmount -= action.payload.price
        },
        clearCart: (state) => {
            state.cartDetails = [];
            state.totalAmount = 0;
        }
    },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;