
const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  updateOrderStatus,
  getAllOrders
} = require("../Controllers/ordercontroller");

const {
  protect,
  adminOnly
} = require("../middleware/Authmiddleware");

// Customer APIs
router.post("/", protect, placeOrder);
router.get("/my-orders", protect, getMyOrders);

// Admin APIs
router.get("/", protect, adminOnly, getAllOrders);
router.patch("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
