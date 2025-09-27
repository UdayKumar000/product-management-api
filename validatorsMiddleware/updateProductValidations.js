import { checkSchema, validationResult } from "express-validator";

const checkSchemaMiddleware = checkSchema({
  id: {
    in: ["params"],
    notEmpty: true,
    isMongoId: true,
    errorMessage: "Invalid product ID format",
  },
  name: {
    optional: true,
    notEmpty: true,
    isString: true,
    errorMessage: "Name is required and should be a string",
  },
  description: {
    optional: true,
    isString: true,
    errorMessage: "Description should be a string",
  },
  low_stock_threshold: {
    optional: true,
    isInt: { options: { min: 0 } },
    toInt: true,
    errorMessage: "Low stock threshold should be a non-negative integer",
  },
});

const validator = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    return res.status(400).json({ success: false, error: firstError.msg });
  }
  next();
};

export const updateProductValidations = [checkSchemaMiddleware, validator];
