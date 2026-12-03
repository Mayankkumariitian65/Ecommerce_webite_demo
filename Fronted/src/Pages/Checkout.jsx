
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/cart")
      .then((res) => {
        setCart(res.data.items || []);
        setTotal(res.data.totalAmount || 0);
      })
      .catch((err) => console.log(err));
  }, []);

  const placeOrder = async () => {
    try {
      setLoading(true);

      await api.post("/orders");

      alert("Order placed successfully!");
      navigate("/my-orders");

    } catch (error) {
      alert(error.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="checkout-item" key={item.product._id}>
              <img
                src={item.product.imageUrl || "https://placehold.co/100"}
                alt={item.product.name}
              />
              <div>
                <h3>{item.product.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <strong>₹{item.subtotal}</strong>
              </div>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          <button onClick={placeOrder} disabled={loading}>
            {loading ? "Processing..." : "Confirm Order"}
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
