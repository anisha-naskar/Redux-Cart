import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

import {
  loadPersistedState,
  persistenceMiddleware
} from "./storage";

import { analyticsMiddleware } from "./middleware";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    preferences: preferencesReducer
  },

  // Restore saved data when the application starts
  preloadedState: loadPersistedState(),

  // Register custom middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      analyticsMiddleware,
      persistenceMiddleware
    )
});