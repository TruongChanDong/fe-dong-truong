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
    toggleLike: (state, action) => {
      const productId = action.payload;

      if (state.likedProducts.includes(productId)) {
        state.likedProducts = state.likedProducts.filter(
          (id) => id !== productId
        );
        state.likeCount -= 1;
      } else {
        state.likedProducts.push(productId);
        state.likeCount += 1;
      }
    },
    incrementLike: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      const isLiked = state.likedProducts.includes(productId);

      if (isLiked) {
        state.likedProducts = state.likedProducts.filter(
          (id) => id !== productId
        );
        state.likeCount -= 1;
      } else {
        state.likedProducts.push(productId);
        state.likeCount += 1;
      }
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
