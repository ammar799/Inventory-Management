const {createProduct, getAllproducts, getSingleProduct, updateProduct, deleteProduct} = require("../controllers/productController");

const express = require("express");
const router = express.Router();

router.post("/", createProduct);
router.get("/", getAllproducts);
router.get("/:id", getSingleProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;