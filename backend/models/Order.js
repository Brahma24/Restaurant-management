const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: String,
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        quantity: Number
      }
    ],
    totalAmount: Number,
    orderNumber: Number,
    status: {
      type: String,
      enum:["pending","ready"],
      default: "preparing"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);