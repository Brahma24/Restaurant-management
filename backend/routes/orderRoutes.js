const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateStatus
} = require("../controllers/orderController");

router.post("/", createOrder);
router.get("/", getOrders);
router.put("/:id/status", updateStatus);
console.log("ORDER ROUTES LOADED");

module.exports = router;