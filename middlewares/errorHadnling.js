export const errorHandlingMiddleware = (err, req, res, next) => {
  console.error("Error occurred:", err);
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    // Error handling for JSON parsing errors
    if (err.status === 400 && "body" in err) {
      return res.status(400).json({
        success: false,
        message: "Invalid JSON format in request body",
      });
    } else {
      // Generic error handler
      res
        .status(500)
        .json({ success: false, message: "Something went wrong!" });
    }
  }
  next();
};
