import Product from "../models/Product.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

// product creation controller
export const createProductController = asyncHandler(async (req, res) => {
  const { name, description, stock_quantity, low_stock_threshold } =
    req.body || {};

  // add product to database
  const createdProduct = await Product.create({
    name,
    description,
    stock_quantity,
    low_stock_threshold,
  });
  return res.status(201).json({
    success: true,
    message: "Product created successfully",
    product: createdProduct,
  });
});

// product update controller
export const updateProductController = asyncHandler(async (req, res) => {
  const { id: productID } = req.params || {};

  const { name, description, low_stock_threshold } = req.body || {};

  // fetch the product from databse
  const existingProduct = await Product.findById(productID);
  if (!existingProduct) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  if (name) existingProduct.name = name;
  if (description) existingProduct.description = description;
  // low_stock_threshold can be 0, so we need to check for undefined
  existingProduct.low_stock_threshold =
    low_stock_threshold ?? existingProduct.low_stock_threshold;

  const updatedProduct = await existingProduct.save();

  return res.status(200).json({
    success: true,
    message: "Product Updated successfully",
    product: updatedProduct,
  });
});

// get product by id controller
export const getProductController = asyncHandler(async (req, res) => {
  const { id: productID } = req.params || {};

  // fetch product from database
  const product = await Product.findById(productID).lean();
  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  return res.status(200).json({ success: true, product });
});

// delete product by id controller
export const deleteProductController = asyncHandler(async (req, res) => {
  const { id: productID } = req.params || {};

  // delete product from database
  const deletedProduct = await Product.findByIdAndDelete(productID);
  if (!deletedProduct) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  return res.status(200).json({
    success: true,
    message: "Product deleted successfully",
    deletedProduct,
  });
});

// get all products controller
export const getAllProductsController = asyncHandler(async (req, res) => {
  const allProducts = await Product.find({}).lean();
  return res.status(200).json({ success: true, products: allProducts });
});

// stock increment controllers
export const incrementStockController = asyncHandler(async (req, res) => {
  const { id: productID } = req.params || {};
  const { quantity } = req.body || {};

  const product = await Product.findByIdAndUpdate(
    productID,
    {
      $inc: { stock_quantity: quantity },
    },
    { new: true }
  );
  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  return res.status(200).json({
    success: true,
    message: "Stock incremented successfully",
    product,
  });
});

// stock decrement controllers
export const decrementStockController = asyncHandler(async (req, res) => {
  const { id: productID } = req.params || {};
  const { quantity } = req.body || {};

  const product = await Product.findById(productID);
  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found" });
  }
  if (product.stock_quantity < quantity) {
    return res.status(400).json({
      success: false,
      message: "Insufficient stock to decrement",
    });
  }
  const updatedProduct = await Product.findByIdAndUpdate(
    productID,
    {
      $inc: { stock_quantity: -quantity },
    },
    { new: true }
  );

  return res.status(200).json({
    success: true,
    message: "Stock decremented successfully",
    product: updatedProduct,
  });
});

// get products with stock less than or equal to low stock threshold
export const lowStockThresholdController = asyncHandler(async (req, res) => {
  const allProducts = await Product.find({
    $expr: { $lte: ["$stock_quantity", "$low_stock_threshold"] },
  }).lean();
  return res.status(200).json({ success: true, products: allProducts });
});
