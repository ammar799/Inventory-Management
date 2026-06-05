const express = require("express");
const router = express.Router();

router.get("/summary", async (req, res) => {
  res.json({
    totalSales: 0,
    totalOrders: 0,
    lowStockCount: 0,
    activeCashiers: 0,
  });
});

module.exports = router;