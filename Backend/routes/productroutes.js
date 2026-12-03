
const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../Controllers/ProductController");

const {
  protect,
  adminOnly
} = require("../middleware/Authmiddleware");

// Customer and Admin
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin Only
router.post("/", protect, adminOnly, addProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
