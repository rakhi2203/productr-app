
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test route (debug)
app.get("/test", (req, res) => {
  res.send("Backend working");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/uploads",express.static("uploads"));

// Start server
app.listen(5000, () => {
  console.log("Server running on 5000");
});

app.post("/direct-otp-test", (req, res) => {
  console.log("DIRECT OTP ROUTE HIT");
  res.json({ message: "Direct route working" });
});

