import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product, ProductState } from "../../types/product";

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  likeCount: 0,
  isLiked: false,
  likedProducts: [],
  likedProductIds: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<Product>) => {
      const product = action.payload;

      if (state.likedProducts.some((p) => p.id === product.id)) {
        state.likedProducts = state.likedProducts.filter(
          (p) => p.id !== product.id
        );
        state.likedProductIds = state.likedProductIds.filter(
          (id) => id !== product.id
        );
        state.likeCount = state.likedProducts.length;
      } else {
        state.likedProducts.push(product);
        state.likedProductIds.push(product.id);
        state.likeCount = state.likedProducts.length;
      }
    },

    incrementLike: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const isLiked = state.likedProductIds.includes(product.id);

      if (isLiked) {
        state.likedProducts = state.likedProducts.filter(
          (p) => p.id !== product.id
        );
        state.likedProductIds = state.likedProductIds.filter(
          (id) => id !== product.id
        );
      } else {
        const productExists = state.likedProducts.some(
          (p) => p.id === product.id
        );
        if (!productExists) {
          state.likedProducts.push(product);
          state.likedProductIds.push(product.id);
        }
      }
      state.likeCount = state.likedProducts.length;
    },
    clear() {
      return initialState;
    },
  },
});

export const { incrementLike, toggleLike, clear } = productSlice.actions;
export default productSlice.reducer;
