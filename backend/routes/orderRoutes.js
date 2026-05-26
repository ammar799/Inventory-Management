const express = require("express");
const router = require(express.router);
const {createOrder} = require("../controllers/orderController");
const {validateOrder} = require("../middleware/validationMiddleware");
router.post("/", validateOrder, createOrder);

module.exports = router;