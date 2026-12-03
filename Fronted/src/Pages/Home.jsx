
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  ShoppingBag
} from "lucide-react";
import "./Home.css";

function Home() {
  const categories = [
    { name: "Electronics", icon: "🎧" },
    { name: "Fashion", icon: "👕" },
    { name: "Accessories", icon: "🎒" },
    { name: "Home & Living", icon: "🏠" }
  ];

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO GREENCART</span>

          <h1>
            Shop Smart.
            <br />
            Live <span>Better.</span>
          </h1>

          <p>
            Discover quality products at amazing prices.
            Your everyday shopping destination.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=700"
            alt="Online Shopping"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="section-heading">
          <div>
            <span>EXPLORE COLLECTIONS</span>
            <h2>Shop by Category</h2>
          </div>
          <Link to="/products">View All <ArrowRight size={16} /></Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to="/products"
              className="category-card"
              key={category.name}
            >
              <div>{category.icon}</div>
              <h3>{category.name}</h3>
              <span>Explore Products →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <div className="section-heading">
          <div>
            <span>OUR COLLECTION</span>
            <h2>Featured Products</h2>
          </div>
          <Link to="/products">View All <ArrowRight size={16} /></Link>
        </div>

        <div className="featured-empty">
          <ShoppingBag size={38} />
          <h3>Discover Our Products</h3>
          <p>Explore our collection and find something you love.</p>
          <Link to="/products" className="shop-btn">
            Explore Products
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div>
          <Truck />
          <h3>Fast Delivery</h3>
          <p>Quick and reliable delivery</p>
        </div>

        <div>
          <ShieldCheck />
          <h3>Secure Shopping</h3>
          <p>Safe shopping experience</p>
        </div>

        <div>
          <Headphones />
          <h3>Customer Support</h3>
          <p>We're here to help you</p>
        </div>
      </section>

    </div>
  );
}

export default Home;
