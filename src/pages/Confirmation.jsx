import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

export default function Confirmation() {

  const orders = useSelector(
    (state) => state.orders.items
  );

  const order = orders[0];

  return (

    <div className="confirmation">

      <div className="success-icon">✓</div>

      <h1>Order Successful!</h1>

      <p>Your order has been placed successfully.</p>

      {order && (
        <>
          <p>Order ID: {order.id}</p>

          <p>
            Total: ₹{(order.total * 83).toFixed(2)}
          </p>
        </>
      )}

      <Link to="/orders">
        View Order History
      </Link>

      <br/>

      <Link to="/">
        Continue Shopping
      </Link>

    </div>
  );
}