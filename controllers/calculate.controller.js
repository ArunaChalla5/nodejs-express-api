const { successResponse } = require("../utils/response");

const calculate = (req, res) => {
  const { Value1, Value2 } = req.body;

  successResponse(res, {
    addition: Value1 + Value2,
    subtraction: Value1 - Value2,
    multiplication: Value1 * Value2
  });
};

module.exports = { calculate };
