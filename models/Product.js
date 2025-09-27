import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  // Name is required and should be trimmed with a max length of 100 characters
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },

  // description is optional with a max length of 1000 characters
  description: {
    type: String,
    dafault: "",
    maxlength: 1000,
  },
  // stock_quantity should be a non-negative number, defaulting to 0
  stock_quantity: {
    type: Number,
    default: 0,
    min: 0,
  },
  low_stock_threshold: {
    type: Number,
    default: 10,
    min: 0,
  },
});

const Product = mongoose.model("Product", productSchema);

export default Product;
