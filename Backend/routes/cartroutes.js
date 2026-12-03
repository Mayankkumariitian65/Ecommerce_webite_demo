
const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart
} = require("../Controllers/cartcontroller");

const { protect } = require("../middleware/Authmiddleware");

// Add Product
router.post("/", protect, addToCart);

// View Cart
router.get("/", protect, getCart);

// Update Quantity
router.put("/:productId", protect, updateCart);

// Remove Product
router.delete("/:productId", protect, removeFromCart);

module.exports = router;
