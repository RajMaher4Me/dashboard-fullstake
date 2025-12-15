import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../slice/productsSlice.js";
import userSlice from "../slice/userSlice.js";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    user:userSlice,
  },
});
