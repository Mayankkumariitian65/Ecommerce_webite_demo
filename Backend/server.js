
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");

const authRoutes = require("./routes/Authroutes");
const productRoutes = require("./routes/productroutes");
const cartRoutes = require("./routes/cartroutes");
const orderRoutes = require("./routes/orderroutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());



// Home API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "E-Commerce Backend API is Running!"
  });
});

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy"
  });
});

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server failed:", error.message);
    process.exit(1);
  }
};

startServer();