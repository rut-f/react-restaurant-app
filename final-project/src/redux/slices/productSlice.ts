import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductModel } from "../../models/ProductModel";

const initialState: ProductModel[] = [];

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<ProductModel[]>) => {
      return action.payload;
    },
    addProduct: (state, action: PayloadAction<ProductModel>) => {
      state.push(action.payload);
    },
    removeProduct: (state, action: PayloadAction<number>) => {
      return state.filter(product => product.id !== action.payload);
    },
    updateProductPurchaseCount: (state, action) => {
      const productId = action.payload;
      const product = state.find(p => p.id === productId);
      if (product) {
        product.purchaseCount += 1;
      }
    }

  },
});

export const { setProducts, addProduct, removeProduct, updateProductPurchaseCount } = productSlice.actions;
export default productSlice.reducer;
