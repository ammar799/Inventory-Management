const Product = require("../models/product");
const { create } = require("../models/user");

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
      const limit = 10;
      const query = {};
      // if cursor exists
      if(req.query.cursor){
        query._id = {$lt:req.query.cursor};
      }
      const products = await Product.find(query).sort({createdAt:-1}).limit(limit);

      // get next cursor
      let nextCursor = null;

      if(products.length === limit){
        nextCursor = products[products.length - 1]._id;
      }
      return res.render("products", {
        products,
        nextCursor,
      });

    }catch(error){
        req.flash("error", error.message);
        return res.redirect("/products");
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

// Search Products
exports.searchProducts = async (req,res) => {
  try{
    const {keyword, category} = req.query;
    const query = {};
    if(keyword){
      query.$text = {$search: keyword};
    };
    if(category){
      query.category = category;
    }
    const products = await Product.find(query);
    return res.render("products", {
      products,
    });
  } catch (error) {
    req.flash("error", error.message);
    return res.redirect("/products");
  }
}
