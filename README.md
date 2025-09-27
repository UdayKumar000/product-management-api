# Product Management API

A RESTful API for managing products with inventory tracking, built with Node.js, Express.js, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Endpoints](#api-endpoints)
- [Data Model](#data-model)
- [Validation](#validation)
- [Error Handling](#error-handling)
- [Usage Examples](#usage-examples)

## ✨ Features

- **Product CRUD Operations**: Create, read, update, and delete products
- **Inventory Management**: Track stock quantities with increment/decrement operations
- **Low Stock Alerts**: Monitor products below their threshold levels
- **Input Validation**: Comprehensive validation for all API inputs
- **Error Handling**: Centralized error handling with meaningful messages
- **MongoDB Integration**: Persistent data storage with Mongoose ODM

## 🛠 Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Express-validator
- **Environment**: dotenv for configuration
- **CORS**: Cross-origin resource sharing enabled
- **Development**: Nodemon for auto-restart

## 📁 Project Structure

```
product-management/
├── config/
│   └── databaseConnection.js      # MongoDB connection configuration
├── controllers/
│   └── productControllers.js      # Business logic for product operations
├── middlewares/
│   ├── asyncHandler.js           # Async error handling wrapper
│   └── errorHandling.js          # Global error handling middleware
├── models/
│   └── Product.js                # Product data model/schema
├── routers/
│   └── productRoutes.js          # API route definitions
├── validatorsMiddleware/
│   ├── createProductValidations.js
│   ├── updateProductValidations.js
│   ├── stockInputValidator.js
│   └── productIdValidator.js
├── package.json                  # Project dependencies and scripts
└── server.js                     # Application entry point
```

## 🚀 Installation

1. **Clone the repository**

bash
git clone <repository-url>
cd product-management

2. **Install dependencies**

bash
npm install

3. **Set up environment variables**
   Create a `.env` file in the root directory:

env
PORT=5000
MONGODB_URL=mongodb://localhost:27017/product-management(your localhost mongoDB url)

4. **Start the application**

   For development:

   npm run dev

   For production:

   npm start

## ⚙️ Configuration

### Environment Variables

| Variable      | Description               | Default  |
| ------------- | ------------------------- | -------- |
| `PORT`        | Server port number        | `5000`   |
| `MONGODB_URL` | MongoDB connection string | Required |

## 🔗 API Endpoints

### Base URL

http://localhost:5000/api/products

### Health Check

- **GET** `/test` - API health check
- **GET** `/` - Welcome message

### Product Operations

#### Create Product

- **POST** `/createProduct`
- **Body**:
  json format
  {
  "name": "Product Name",
  "description": "Product description (optional)",
  "stock_quantity": 100,
  "low_stock_threshold": 10
  }

#### Get All Products

- **GET** `/getAllProducts`
- **Response**: Array of all products

#### Get Product by ID

- **GET** `/getProduct/:id`
- **Parameters**: `id` - Product MongoDB ObjectId

#### Update Product

- **PUT** `/updateProduct/:id`
- **Parameters**: `id` - Product MongoDB ObjectId
- **Body**:
  json format (all fields are optional)
  {
  "name": "Updated Name (optional)",
  "description": "Updated description (optional)",
  "low_stock_threshold": 15
  }

#### Delete Product

- **DELETE** `/deleteProduct/:id`
- **Parameters**: `id` - Product MongoDB ObjectId

### Stock Management

#### Increment Stock

- **PATCH** `/incrementStock/:id`
- **Parameters**: `id` - Product MongoDB ObjectId
- **Body**:
  json (provide a +ve integer)
  {
  "quantity": 50
  }

#### Decrement Stock

- **PATCH** `/decrementStock/:id`
- **Parameters**: `id` - Product MongoDB ObjectId
- **Body**:
  json (provide a +ve integer)
  {
  "quantity": 25
  }

#### Low Stock Alert

- **GET** `/lowStockThreshold`
- **Response**: Array of products with stock ≤ low_stock_threshold

## 📊 Data Model

### Product Schema

javascript
{
name: {
type: String,
required: true,
trim: true,
maxlength: 100
},
description: {
type: String,
default: "",
maxlength: 1000
},
stock_quantity: {
type: Number,
default: 0,
min: 0
},
low_stock_threshold: {
type: Number,
default: 10,
min: 0
}
}

### Field Descriptions

| Field                 | Type   | Required | Description                              |
| --------------------- | ------ | -------- | ---------------------------------------- |
| `name`                | String | Yes      | Product name (max 100 chars)             |
| `description`         | String | No       | Product description (max 1000 chars)     |
| `stock_quantity`      | Number | No       | Current stock count (≥ 0, default: 0)    |
| `low_stock_threshold` | Number | No       | Low stock alert level (≥ 0, default: 10) |

## ✅ Validation

### Product Creation Validation

- **name**: Required, must be a non-empty string
- **description**: Optional string
- **stock_quantity**: Optional non-negative integer
- **low_stock_threshold**: Optional non-negative integer

### Product Update Validation

- **name**: Optional string
- **description**: Optional string
- **low_stock_threshold**: Optional non-negative integer

### Stock Operations Validation

- **quantity**: Required positive integer
- **id**: Valid MongoDB ObjectId

### Product ID Validation

- Must be a valid MongoDB ObjectId format

## 🚨 Error Handling

### Error Response Format

json
{
"success": false,
"message": "Error description"
}

### Common Error Codes

- **400**: Bad Request (validation errors, insufficient stock)
- **404**: Product not found
- **500**: Internal server error

### Validation Errors

Returns detailed validation error messages for invalid inputs.

## 📖 Usage Examples

### Create a New Product

bash
curl -X POST http://localhost:5000/api/products/createProduct \
 -H "Content-Type: application/json" \
 -d '{
"name": "Laptop",
"description": "High-performance laptop",
"stock_quantity": 50,
"low_stock_threshold": 5
}'

### Get All Products

bash
curl http://localhost:5000/api/products/getAllProducts

### Update Product Stock

bash
curl -X PATCH http://localhost:5000/api/products/incrementStock/60f7b1b9e1b9c72d4c8b4567 \
 -H "Content-Type: application/json" \
 -d '{"quantity": 25}'

### Check Low Stock Products

bash
curl http://localhost:5000/api/products/lowStockThreshold

## 🔧 Development

### Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not implemented)

## 📝 API Response Examples

### Successful Product Creation

json
{
"success": true,
"message": "Product created successfully",
"product": {
"\_id": "60f7b1b9e1b9c72d4c8b4567",
"name": "Laptop",
"description": "High-performance laptop",
"stock_quantity": 50,
"low_stock_threshold": 5,
"\_\_v": 0
}
}

### Product Not Found

json
{
"success": false,
"message": "Product not found"
}

### Validation Error

json
{
"success": false,
"message": "Validation failed",
"errors": [
{
"field": "name",
"message": "Name is required and should be a string"
}
]
}
