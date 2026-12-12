import { useSelector } from "react-redux";

import { Link } from "react-router-dom";

export default function Orders() {

  const orders = useSelector(
    (state) => state.orders.items
  );

  return (

    <main className="container">

      <h1>My Orders</h1>

      {orders.length === 0 ? (

        <div className="message">
          <h2>No Orders Yet</h2>
          <Link to="/">Start Shopping</Link>
        </div>

      ) : (

        orders.map((order) => (

          <div className="order-card" key={order.id}>

            <h3>Order ID: {order.id}</h3>

            <p>Status: {order.status}</p>

            <p>
              Date: {new Date(order.date).toLocaleString()}
            </p>

            <p>
              Total: ₹{(order.total * 83).toFixed(2)}
            </p>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.title} × {item.quantity}
              </p>
            ))}

          </div>

        ))

      )}

    </main>
  );
}