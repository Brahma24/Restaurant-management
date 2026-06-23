import React, { useEffect, useState } from "react";
import API from "../services/api";
import './Order.css';

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = () => {
      API.get("/orders")
        .then((res) => {
          setOrders(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    };

    fetchOrders();

    const interval = setInterval(fetchOrders, 3000);

    return () => clearInterval(interval);
  }, []);

  const markReady = async (id) => {
    try {
      const response = await API.put(
        `/orders/${id}/status`,
        {
          status: "ready",
        }
      );

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === id ? response.data : order
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

return (
  <div className="order-container">
    <h1 className="order-title">
      Restaurant Orders
    </h1>

    {orders.map((order) => (
      <div className="order-card" key={order._id}>

        <h3>Customer: {order.customerName}</h3>

        <h2>Order No: {order.orderNumber}</h2>

        <p className={
          order.status === "ready"
            ? "status-ready"
            : "status-pending"
        }>
          Status: {order.status}
        </p>

        <h4>Items:</h4>

        {order.items.map((item, index) => (
          <div key={index}>
            {item.name} × {item.quantity}
          </div>
        ))}

        <h4>Total: ₹{order.totalAmount}</h4>

        {order.status !== "ready" && (
          <button
            className="ready-btn"
            onClick={() => markReady(order._id)}
          >
            Mark Ready
          </button>
        )}
      </div>
    ))}
  </div>
);
};

export default Order;