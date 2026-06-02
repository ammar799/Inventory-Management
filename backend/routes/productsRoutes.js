const {createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct, searchProducts} = require("../controllers/productController");
console.log({
    createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct, searchProducts
});
const {validateProduct} = require("../middleware/validationMiddleware");
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const  authoriseRoles  = require("../middleware/roleMiddleware");

router.post("/", protect, validateProduct,authoriseRoles("admin","manager"), createProduct);
router.get("/", getAllProducts);
router.put("/:id", protect, authoriseRoles("admin","manager"), updateProduct);
router.delete("/:id", protect, authoriseRoles("admin","manager"), deleteProduct);
router.get("/search",searchProducts);
router.get("/:id", getSingleProduct);
module.exports = router;