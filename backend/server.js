const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");


const orderRoutes = require("./routes/orderRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(logger);

// routes

app.use("/api/orders", orderRoutes);
let orders=[];
app.get("/orders",(req,res)=>{
  res.json(orders);
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});