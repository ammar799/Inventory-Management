const validateProduct = (req, res, next) => {
  const { price, stock } = req.body;

  // Validate Price
  if (price < 0) {
    return res.status(400).json({
      success: false,
      message: "Price cannot be negative",
    });
  }

  // Validate Stock
  if (stock < 0) {
    return res.status(400).json({
      success: false,
      message: "Stock cannot be negative",
    });
  }

  next();
};

const validateOrder = (req, res, next) => {
  
  const { quantity, paymentAmount } = req.body;

  // Validate Order Quantity
  if (quantity <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid quantity",
    });
  }
  

  // Validate Payment
  if (paymentAmount < 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid payment amount",
    });
  }

  next();
};

module.exports = {
  validateProduct,
  validateOrder,
};