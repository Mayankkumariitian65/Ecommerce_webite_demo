
import { Link } from "react-router-dom";
import { Store } from "lucide-react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Store size={28} />
            <span>GreenCart</span>
          </Link>

          <p>
            Your one-stop destination for quality products
            at amazing prices. Shop smarter and live better
            with GreenCart.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/my-orders">My Orders</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link to="/login">My Account</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/my-orders">Order Tracking</Link>
        </div>

        {/* About */}
        <div className="footer-column">
          <h3>About GreenCart</h3>
          <p>Quality Products</p>
          <p>Secure Shopping</p>
          <p>Customer Satisfaction</p>
          <p>Easy Online Shopping</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} GreenCart.
          All rights reserved.
        </p>

        <p>Designed for a better shopping experience.</p>
      </div>

    </footer>
  );
}

export default Footer;
