const express = require("express");
const router = express.Router();

const validateNumbers = require("../middleware/validateNumbers");
const { calculate } = require("../controllers/calculate.controller");

router.get("/hello", (req, res) => {
  res.json({
    message: "Hello, world!",
    status: "success"
  });
});

router.post("/calculate", validateNumbers, calculate);

module.exports = router;
