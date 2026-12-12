import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate, Link } from "react-router-dom";

import { placeOrder } from "../features/orders/ordersSlice";

import {
  selectCartItems,
  selectTotal,
  clearCart
} from "../features/cart/cartSlice";

export default function Checkout() {

  const items = useSelector(selectCartItems);

  const total = useSelector(selectTotal);

  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [address, setAddress] = useState("");

  const [city, setCity] = useState("");

  const [postal, setPostal] = useState("");

  const [payment, setPayment] = useState("Cash on Delivery");

  function handleOrder(e) {

    e.preventDefault();

    if (!items.length) return;

    dispatch(placeOrder({
      items,
      total,
      customer: user,
      address,
      city,
      postal,
      payment
    }));

    dispatch(clearCart());

    navigate("/confirmation");
  }

  if (!items.length) {
    return (
      <main className="container">
        <h2>Your cart is empty.</h2>
        <Link to="/">Return to shop</Link>
      </main>
    );
  }

  return (

    <main className="checkout-container">

      <form onSubmit={handleOrder}>

        <h1>Checkout</h1>

        <input
          placeholder="Delivery Address"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          placeholder="City"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          placeholder="PIN Code"
          required
          value={postal}
          onChange={(e) => setPostal(e.target.value)}
        />

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option>Cash on Delivery</option>
          <option>Demo Card Payment</option>
        </select>

        <h2>
          Total: ₹{(total * 83).toFixed(2)}
        </h2>

        <button type="submit">
          Place Order
        </button>

        <p>No real payment is processed.</p>

      </form>

    </main>
  );
}