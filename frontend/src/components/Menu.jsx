import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import './MenuStyle.css';
import API from '../services/api';
import { useEffect } from "react";
import{motion} from "framer-motion";
const Menu = () => {
    const[selecteditems,setSelecteditems]=useState([]);
    const addToCart =(item) =>{
 
        if(customerName.trim() === ""){
             alert('Please enter customer name');
             return;

        }
          const existingItem = selecteditems.find(
    (food) => food.id === item.id
  );

  if (existingItem) {
    increaseQuantity(item.id);
  } else {
    setSelecteditems([
      ...selecteditems,
      { ...item, quantity: 1 }
    ]);

        console.log(item);
        
    };
}
    const total = selecteditems.reduce((sum,item) => sum+item.price*item.quantity,0);
    const removeItem = (indexToRemove)=>{
        setSelecteditems(selecteditems.filter((_,index)=>index!==indexToRemove));    
    };
    const [customerName,setCustomerName]=useState("");
    const increaseQuantity = (id) => {
  setSelecteditems(
    selecteditems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};
const [search,setSearch]=useState("");
const decreaseQuantity = (id) => {
  setSelecteditems(
    selecteditems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};


   
  const menuItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 180,
      quantity:1,
    },
    {
      id: 2,
      name: "Fried Rice",
      price: 150,
      quantity:1,
    },
    {
      id: 3,
      name: "Burger",
      price: 120,
      quantity:1,
    },
        {
      id: 4,
      name: "Pasta",
      price: 120,
      quantity:1,
    },
        {
      id: 5,
      name: "Sandwich",
      price: 140,
      quantity:1,
    },
        {
      id: 6,
      name: "Shawarma",
      price: 140,
      quantity:1,
    },
        {
      id: 7,
      name: "Brownie",
      price: 100,
      quantity:1,
    },
           {
      id: 8,
      name: "Mojito",
      price: 100,
      quantity:1,
    },

  ];
const placeOrder = async () => {
         if(selecteditems.length === 0){
          alert("Cart is empty");
          return;
        }
  try {
    const response = await API.post("/orders", {
      customerName,
      items: selecteditems,
      totalAmount: total,
    });

    setBill(response.data.order);

    alert(
      "Order placed successfully! Order No: " +
      response.data.order.orderNumber
    );

    setSelecteditems([]);
  } catch (error) {
    console.log(error);
    alert("Order failed");
  }
};
const[bill,setBill]=useState(null);
useEffect(() => {
  if (!bill) return;

  const interval = setInterval(async () => {
    try {
      const response = await API.get("/orders");

      const updatedOrder = response.data.find(
        (order) => order._id === bill._id
      );

      if (updatedOrder) {
        setBill(updatedOrder);
      }
    } catch (error) {
      console.log(error);
    }
  }, 5000);

  return () => clearInterval(interval);
}, [bill]);

  return (
    <motion.div className='container'initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}}>
      <motion.h1 intial={{opacity:0,y:-50}} animate={{opacity:1,y:0}} transition={{duration:1}}>Restaurant Menu</motion.h1>
        <div>
        <h2>Customer Details</h2>
        <input className='customer-input' type='text'
         placeholder='enter customer name' 
         value={customerName}
         onChange={(e) => setCustomerName(e.target.value)} />
         
    </div>
    <input className='search'
  type="text"
  placeholder="Search food..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<div className='menu-grid'>
      {menuItems.filter((item)=>
      item.name.toLowerCase().includes(search.toLowerCase()))
      .map((item) => (
        <motion.div  className='menu-card'key={item.id} whileHover={{scale:1.05,y:-10}} whileTap={{scale:0.95}}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.9}} className='add-btn'onClick={() => addToCart(item)}> Add      </motion.button>
          
         
        </motion.div>
      ))}
              </div>

      <h2>Selected Items</h2>
      <h2>Customer:{customerName}</h2>

{selecteditems.map((item, index) => (
  <div key={index}>
    {item.name} - ₹{item.price}
    <button className='remove-btn'onClick={() => removeItem(index)}>Remove</button>
    <button className='btn' onClick={()=> decreaseQuantity(item.id)} > -</button>
    {item.quantity}
    <button className='btn'onClick={()=> increaseQuantity(item.id)}> +</button>
    ₹{item.price*item.quantity}
  </div>
))}
    <div className='total'>
        <h2> Total Amount:₹{total}</h2>
    </div>
    
    <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.9}}className="add-btn" onClick={placeOrder}>Place Order</motion.button>{bill && (  <div className="bill">
    <h2>Restaurant Bill</h2>
    <p><strong>Order No:</strong> {bill.orderNumber}</p>
    <p><strong>Customer:</strong> {bill.customerName}</p>
    <p><strong>Status:</strong> {bill.status}</p>
  

    <h3>Items</h3>

    {bill.items.map((item, index) => (
      <div key={index}>
        {item.name} × {item.quantity}
        = ₹{item.price * item.quantity}
      </div>
    ))}

    <h3>Total: ₹{bill.totalAmount}</h3>
  </div>
)}


  
    </motion.div>
  );
}



export default Menu