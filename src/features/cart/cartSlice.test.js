import { describe, it, expect } from "vitest";

import reducer, { addToCart } from "./cartSlice";

describe("Cart Reducer", () => {

  it("should add product to cart", () => {

    const product = {
      id: 1,
      title: "Test Product",
      price: 20
    };

    const state = reducer(
      undefined,
      addToCart(product)
    );

    expect(state.items.length).toBe(1);

    expect(state.items[0].quantity).toBe(1);

  });

});