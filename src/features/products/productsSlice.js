import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter
} from "@reduxjs/toolkit";

const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",

  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return await response.json();

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  "products/fetchDetails",

  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${id}`
      );

      if (!response.ok) {
        throw new Error("Product not found");
      }

      return await response.json();

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,
  selectedProduct: null
});

const productsSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    clearSelectedProduct(state) {
      state.selectedProduct = null;
    }
  },

  extraReducers: (builder) => {

    builder

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";

        productsAdapter.setAll(
          state,
          action.payload
        );
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;

        productsAdapter.upsertOne(
          state,
          action.payload
        );
      });
  }
});

export const { clearSelectedProduct } =
  productsSlice.actions;

export const productSelectors =
  productsAdapter.getSelectors(
    (state) => state.products
  );

export const selectAllProducts =
  productSelectors.selectAll;

export const selectProductById =
  productSelectors.selectById;

export default productsSlice.reducer;