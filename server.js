import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import databaseConnection from "./config/databaseConnection.js";
import productRouter from "./routers/productRoutes.js";
import { errorHandlingMiddleware } from "./middlewares/errorHadnling.js";

// Load environment variables
dotenv.config();

const port = process.env.PORT || 5000;
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
// handle all requests to /api/products/ route
app.use("/api/products/", productRouter);
// Error handling middleware for JSON parsing errors
app.use(errorHandlingMiddleware);

const startServer = async () => {
  try {
    // Wait for DB connection first
    await databaseConnection();
    // after database is connected, start the server
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to connect to DB:", err);
    process.exit(1);
  }
};

startServer();
