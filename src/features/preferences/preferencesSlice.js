import { createSlice } from "@reduxjs/toolkit";

const preferencesSlice = createSlice({

  name: "preferences",

  initialState: {
    darkMode: false,
    category: "all"
  },

  reducers: {

    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    }
  }
});

export const {
  toggleDarkMode,
  setCategory
} = preferencesSlice.actions;

export default preferencesSlice.reducer;