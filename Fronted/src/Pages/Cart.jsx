
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import api from "../services/api";
import "./cart.css";

function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const response = await api.get("/cart");

      setCart(response.data.items || []);
      setTotal(response.data.totalAmount || 0);

    } catch (error) {
      console.log("Cart Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update Quantity
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      await api.put(`/cart/${productId}`, { quantity });
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  // Remove Product
  const removeProduct = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`);
      fetchCart();
    } catch (error) {
      alert("Unable to remove product");
    }
  };

  if (loading) return <h2 className="cart-message">Loading Cart...</h2>;

  return (
    <div className="cart-page">

      <h1>Shopping Cart</h1>
      <p className="cart-subtitle">Your selected products</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={55} />
          <h2>Your Cart is Empty</h2>
          <p>Add some products to start shopping.</p>
          <Link to="/products">Shop Now</Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.product._id}>

                <img
                  src={
                    item.product.imageUrl ||
                    "https://placehold.co/150x150?text=Product"
                  }
                  alt={item.product.name}
                />

                <div className="cart-info">
                  <h3>{item.product.name}</h3>
                  <p>₹{item.product.price}</p>

                  <div className="quantity-control">
                    <button
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity - 1
                        )
                      }
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      disabled={item.quantity >= item.product.stock}
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div className="cart-right">
                  <strong>₹{item.subtotal}</strong>

                  <button
                    className="remove-btn"
                    onClick={() => removeProduct(item.product._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{total}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <strong>Free</strong>
            </div>

            <hr />

            <div className="summary-row total-row">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>
          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
