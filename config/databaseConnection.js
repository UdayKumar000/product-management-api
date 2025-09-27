import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// MongoDB connection options
const options = {
  serverSelectionTimeoutMS: 5000, // Fail fast if cannot connect
};

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL, options);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Stop app if DB connection fails
  }
};

export default connectDB;
