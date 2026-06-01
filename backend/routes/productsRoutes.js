const {createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct, searchProducts} = require("../controllers/productController");
console.log({
    createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct, searchProducts
});
const {validateProduct} = require("../middleware/validationMiddleware");
const express = require("express");
const router = express.Router();

router.post("/", validateProduct, createProduct);
router.get("/", getAllProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.get("/search", searchProducts);
router.get("/:id", getSingleProduct);
module.exports = router;