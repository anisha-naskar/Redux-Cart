import {
  createSlice,
  nanoid
} from "@reduxjs/toolkit";

const ordersSlice = createSlice({

  name: "orders",

  initialState: {
    items: []
  },

  reducers: {

    placeOrder: {

      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },

      prepare: (order) => ({
        payload: {
          ...order,
          id: nanoid(),
          date: new Date().toISOString(),
          status: "Confirmed"
        }
      })
    }
  }
});

export const { placeOrder } =
  ordersSlice.actions;

export default ordersSlice.reducer;