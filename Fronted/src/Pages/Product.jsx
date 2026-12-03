
import { useEffect, useState } from "react";
import { Search, ShoppingCart, Star, SlidersHorizontal } from "lucide-react";
import api from "../services/api";
import "./product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getFallbackImage = (name = "") => {
    const value = name.toLowerCase();

    if (value.includes("watch")) {
      return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700";
    }

    if (value.includes("headphone")) {
      return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700";
    }

    if (value.includes("shoe")) {
      return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700";
    }

    return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700";
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/products?search=${encodeURIComponent(search)}`
      );

      const data = response.data;

      setProducts(
        Array.isArray(data)
          ? data
          : data.products || data.data || []
      );

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const handleAddToCart = async (productId) => {
    try {
      if (!localStorage.getItem("token")) {
        alert("Please login first!");
        return;
      }

      const response = await api.post("/cart", {
        productId,
        quantity: 1
      });

      alert(response.data.message || "Added to cart!");

    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to add product"
      );
    }
  };

  return (
    <div className="products-page">

      {/* Header */}
      <section className="products-heading">
        <span className="products-tag">GREEN CART COLLECTION</span>
        <h1>Find Your Perfect Product</h1>
        <p>Discover quality products at prices you'll love.</p>

        {/* Center Search */}
        <div className="product-search">
          <Search size={21} />

          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Product Heading */}
      <section className="product-section">

        <div className="product-section-heading">
          <div>
            <h2>Our Products</h2>
            <p>Explore our latest collection</p>
          </div>

          <span className="product-count">
            {products.length} Products
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="product-message">
            Loading products...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="product-message product-error">
            {error}
            <button onClick={fetchProducts}>Try Again</button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          <div className="product-grid">

            {products.map((product) => {
              const image =
                product.imageUrl ||
                product.image ||
                product.images?.[0] ||
                product.thumbnail ||
                getFallbackImage(product.name);

              return (
                <div className="product-card" key={product._id}>

                  <div className="product-image-wrapper">

                    <img
                      src={image}
                      alt={product.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          getFallbackImage(product.name);
                      }}
                    />

                    <span className="product-badge">
                      GreenCart
                    </span>

                  </div>

                  <div className="product-details">

                    <h3>{product.name}</h3>

                    <p className="product-description">
                      {product.description || "Quality product at a great price."}
                    </p>

                    <div className="product-rating">
                      <Star size={15} fill="#F59E0B" color="#F59E0B" />
                      <span>Quality Product</span>
                    </div>

                    <div className="product-bottom">

                      <div>
                        <span className="product-price">
                          ₹{product.price}
                        </span>

                        <p className="product-stock">
                          {product.stock > 0
                            ? `${product.stock} items available`
                            : "Out of stock"}
                        </p>
                      </div>

                    </div>

                    <button
                      className="add-cart-btn"
                      disabled={product.stock <= 0}
                      onClick={() => handleAddToCart(product._id)}
                    >
                      <ShoppingCart size={18} />
                      {product.stock > 0
                        ? "Add to Cart"
                        : "Out of Stock"}
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="product-message">
            <Search size={40} />
            <h3>No products found</h3>
            <p>Try searching with another product name.</p>
          </div>
        )}

      </section>
    </div>
  );
}

export default Product;
