const Order = require("../models/Order");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { customerName, items, totalAmount } = req.body;

    const count = await Order.countDocuments();

    const order = await Order.create({
      customerName,
      items,
      totalAmount,
      orderNumber: count + 1
    });

    res.status(201).json({
      message: "Order placed",
      order
    });
  } catch (err) {
  console.log("CREATE ORDER ERROR:", err);

  res.status(500).json({
    message: "Error placing order",
    error: err.message
  });
}
console.log(req.body);
console.log(order.orderNumber);
};

// GET ALL ORDERS (admin view)
const getOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
};

// UPDATE ORDER STATUS
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // optional: validate status
    const allowed = [ "pending", "ready"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = { createOrder, getOrders, updateStatus };