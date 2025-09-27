import { checkSchema, validationResult } from "express-validator";

const checkSchemaMiddleware = checkSchema({
  id: {
    in: ["params"],
    notEmpty: true,
    isMongoId: true,
    errorMessage: "Invalid product ID format",
  },
  quantity: {
    isInt: { options: { min: 0 } },
    toInt: true,
    errorMessage: "Stock quantity is required should be a non-negative integer",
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

export const stockValidator = [checkSchemaMiddleware, validator];
