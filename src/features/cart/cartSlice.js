import {
  createSlice,
  createSelector
} from "@reduxjs/toolkit";

const cartSlice = createSlice({

  name: "cart",

  initialState: {
    items: [],
    discountCode: ""
  },

  reducers: {

    addToCart: (state, action) => {

      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1
        });
      }
    },

    increaseQuantity: (state, action) => {

      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) item.quantity++;
    },

    decreaseQuantity: (state, action) => {

      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity = Math.max(1, item.quantity - 1);
      }
    },

    removeFromCart: (state, action) => {

      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.discountCode = "";
    },

    applyDiscount: (state, action) => {
      state.discountCode = action.payload;
    }
  }
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  applyDiscount
} = cartSlice.actions;

export const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [
    selectSubtotal,
    (state) => state.cart.discountCode
  ],
  (subtotal, code) =>
    code.toUpperCase() === "ICE10"
      ? subtotal * 0.10
      : 0
);

export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.05
);

export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);

export default cartSlice.reducer;