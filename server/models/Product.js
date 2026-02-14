const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: String,
  price: Number,
  image: String,
  status: {
    type: String,
    default: "unpublished"
  }
});

module.exports = mongoose.model("Product", productSchema);
