const { errorResponse } = require("../utils/response");

const validateNumbers = (req, res, next) => {
  const { Value1, Value2 } = req.body;

  if (typeof Value1 !== "number" || typeof Value2 !== "number") {
    return errorResponse(res, "Value1 and Value2 must be numbers");
  }

  next();
};

module.exports = validateNumbers;
