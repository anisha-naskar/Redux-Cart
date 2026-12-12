import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Link, useNavigate } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyDiscount,
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal
} from "../features/cart/cartSlice";

export default function Cart() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const items = useSelector(selectCartItems);

  const subtotal = useSelector(selectSubtotal);

  const discount = useSelector(selectDiscount);

  const tax = useSelector(selectTax);

  const total = useSelector(selectTotal);

  const [code, setCode] = useState("");

  const money = (value) =>
    `₹${(value * 83).toFixed(2)}`;

  return (

    <main className="container">

      <h1>My Shopping Cart</h1>

      {items.length === 0 ? (

        <div className="message">
          <h2>Your Cart is Empty</h2>
          <Link to="/" className="main-btn">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <div className="cart-layout">

          <div>

            {items.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.title}/>

                <div>
                  <h3>{item.title}</h3>

                  <p>{money(item.price)}</p>

                  <button onClick={() =>
                    dispatch(decreaseQuantity(item.id))
                  }>
                    −
                  </button>

                  <span> {item.quantity} </span>

                  <button onClick={() =>
                    dispatch(increaseQuantity(item.id))
                  }>
                    +
                  </button>

                  <button onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }>
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="summary">

            <h2>Order Summary</h2>

            <input
              placeholder="Enter ICE10"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <button onClick={() =>
              dispatch(applyDiscount(code))
            }>
              Apply Coupon
            </button>

            <p>Subtotal: {money(subtotal)}</p>

            <p>Discount: -{money(discount)}</p>

            <p>Tax (5%): {money(tax)}</p>

            <h2>Total: {money(total)}</h2>

            <button onClick={() => navigate("/checkout")}>
              Checkout
            </button>

          </div>

        </div>

      )}

    </main>
  );
}