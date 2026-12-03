
import { useEffect, useState } from "react";
import api from "../services/api";

function Myorder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my-orders")
      .then((res) => setOrders(res.data.orders || []))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2>Loading orders...</h2>;

  return (
    <div style={{ padding: "40px 7%" }}>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "20px"
          }}>
            <h3>Order ID: {order._id}</h3>

            <p>Status: <strong style={{ color: "#15803d" }}>
              {order.status}
            </strong></p>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} × {item.quantity} — ₹{item.price * item.quantity}
              </p>
            ))}

            <h3>Total: ₹{order.totalAmount}</h3>
            <small>
              {new Date(order.createdAt).toLocaleDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default Myorder;
