const express = require("express");
const router = express.Router();
const {createOrder,getAllOrders} = require("../controllers/orderController");
const {validateOrder} = require("../middleware/validationMiddleware");
router.get("/", getAllOrders);
router.post("/", validateOrder, createOrder);

module.exports = router;