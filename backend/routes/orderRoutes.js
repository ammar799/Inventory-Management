const express = require("express");
const router = express.Router();
const {createOrder,getAllOrders} = require("../controllers/orderController");
const {validateOrder} = require("../middleware/validationMiddleware");
const {protect} = require("../middleware/authMiddleware");
router.get("/", getAllOrders);
router.post("/",protect ,validateOrder, createOrder);

module.exports = router;