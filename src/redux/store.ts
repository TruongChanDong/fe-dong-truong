import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/slice/authSlice';
import productReducer from '../redux/slice/productSlice'
import cartReducer from '../redux/slice/cartSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
