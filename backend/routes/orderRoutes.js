const express = require("express");
const router = express.Router();
const {createOrder,getAllOrders} = require("../controllers/orderController");
const {validateOrder} = require("../middleware/validationMiddleware");
router.post("/", validateOrder, createOrder);
router.get("/", getAllOrders);

module.exports = router;