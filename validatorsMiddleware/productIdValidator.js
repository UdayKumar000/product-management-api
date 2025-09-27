import { checkSchema, validationResult } from "express-validator";

const checkSchemaMiddleware = checkSchema({
  id: {
    in: ["params"],
    notEmpty: true,
    isMongoId: true,
    errorMessage: "Invalid product ID format",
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

export const productIdValidator = [checkSchemaMiddleware, validator];
