const successResponse = (res, data) => {
  res.json({
    status: "success",
    ...data
  });
};

const errorResponse = (res, message, code = 400) => {
  res.status(code).json({
    status: "error",
    message
  });
};

module.exports = { successResponse, errorResponse };
