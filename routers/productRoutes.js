import express from "express";
import {
  createProductController,
  updateProductController,
  deleteProductController,
  getAllProductsController,
  getProductController,
  incrementStockController,
  decrementStockController,
  lowStockThresholdController,
} from "../controllers/productControllers.js";
import { createProductValidations } from "../validatorsMiddleware/createProductValidations.js";
import { updateProductValidations } from "../validatorsMiddleware/updateProductValidations.js";
import { stockValidator } from "../validatorsMiddleware/stockInputValidator.js";
import { productIdValidator } from "../validatorsMiddleware/productIdValidator.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.status(200).json({ success: true, message: "API is working!" });
});

router.get("/", (req, res) => {
  res.send("Welcome to Product Management API");
});

router.get("/getProduct/:id", productIdValidator, getProductController);
router.get("/getAllProducts", getAllProductsController);
router.post(
  "/createProduct",
  createProductValidations,
  createProductController
);

router.put(
  "/updateProduct/:id",
  updateProductValidations,
  updateProductController
);
router.delete(
  "/deleteProduct/:id",
  productIdValidator,
  deleteProductController
);

// stock handling routes
router.patch("/incrementStock/:id", stockValidator, incrementStockController);
router.patch("/decrementStock/:id", stockValidator, decrementStockController);
router.get("/lowStockThreshold", lowStockThresholdController);

router.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

export default router;
