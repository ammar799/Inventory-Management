const {createProduct, getAllproducts, getSingleProduct, updateProduct, deleteProduct, searchProducts} = require("../controllers/productController");
const {validateProduct} = require("../middleware/validationMiddleware");
const express = require("express");
const router = express.Router();

router.post("/", validateProduct, createProduct);
router.get("/", getAllproducts);
router.get("/:id", getSingleProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.get("/search", searchProducts);

module.exports = router;