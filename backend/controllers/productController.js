const Product = require("../models/product");

exports.createProduct = async (req,res) => {
    try{
        await Product.create(req.body);
        req.flash("sucess", "Product Created");
        return res.redirect("/products");
    }catch(error){
        req.flash("error", error.message);
        return res.redirect("/products");
    }
}
// get all products
exports.getAllProducts = async (req,res) =>{
    try{
        const products = await Product.find();
        return res.render("products",{products});
    }catch(error){
        req.flash("error", error.message);
        return res.redirect("/");
    }
}
// get single products
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      req.flash("error", "Product not found");

      return res.redirect("/products");
    }

    return res.render("singleProduct", {
      product,
    });
  } catch (error) {
    req.flash("error", error.message);

    return res.redirect("/products");
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      req.flash("error", "Product not found");

      return res.redirect("/products");
    }

    req.flash("success", "Product updated successfully");

    return res.redirect("/products");
  } catch (error) {
    req.flash("error", error.message);

    return res.redirect("/products");
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      req.flash("error", "Product not found");

      return res.redirect("/products");
    }

    req.flash("success", "Product deleted successfully");

    return res.redirect("/products");
  } catch (error) {
    req.flash("error", error.message);

    return res.redirect("/products");
  }
};
