
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ShoppingCart, User, Store, LogOut } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  useEffect(() => {
    const updateAuth = () => {
      setToken(localStorage.getItem("token"));
      setUser(
        JSON.parse(localStorage.getItem("user") || "null")
      );
    };

    window.addEventListener("authChanged", updateAuth);

    return () => {
      window.removeEventListener("authChanged", updateAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <Store size={25} />
        <span>GreenCart</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        {token && (
          <Link to="/my-orders">My Orders</Link>
        )}

        {token && user?.role === "admin" && (
          <Link to="/admin">Dashboard</Link>
        )}
      </div>

      <div className="nav-actions">

        {token ? (
          <>
            <Link to="/cart" title="Shopping Cart">
              <ShoppingCart size={22} />
            </Link>

            <span className="nav-user">
              <User size={18} />
              {user?.name || "Account"}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
