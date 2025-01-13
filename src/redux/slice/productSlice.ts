/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { Product, ProductState } from "../../types/product";

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  likeCount: 0,
  isLiked: false,
  likedProducts: [],
  likedProductIds: [], // Thêm mảng để lưu ID
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://api.escuelajs.co/api/v1/products"
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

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
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.products = action.payload;
          state.loading = false;
        }
      )
      .addCase(fetchProducts.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { incrementLike, toggleLike } = productSlice.actions;
export default productSlice.reducer;
