// routes/inventoryRoutes.js

const express = require("express");
const router = express.Router();

const {  createOrder, getAlerts} = require("../controllers/inventoryController");

router.post("/create-order", createOrder);
router.get("/alerts", getAlerts);

module.exports = router;