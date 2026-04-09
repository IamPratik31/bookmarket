 const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  name: String,
  price: Number,
  branch: String,
  condition: String,
  sellerPhone: String,
  sellerId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Book", bookSchema);