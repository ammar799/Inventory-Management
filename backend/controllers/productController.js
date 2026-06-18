const Product = require("../models/product");
const { create } = require("../models/user");

exports.createProduct = async (req, res) => {
  try {
    // console.log("Creating Product with data:", req.body);
    const product = await Product.create({
      name: req.body.name,
      category: req.body.category,
      basePrice: req.body.basePrice,
      taxRate: req.body.taxRate,
      variants: req.body.variants,
    });

    await Inventory.create({
      product: product._id,
      store: req.user.store,
      stock: req.body.stock || 0,
    });

    return res.status(201).json({
      success: true,
      message: "Product Created",
    });
  } catch (error) {
    //req.flash("error", error.message);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
// get all products
// exports.getAllProducts = async (req,res) =>{
//     try{
//       const limit = 10;
//       const query = {};
//       // if cursor exists
//       if(req.query.cursor){
//         query._id = {$lt:req.query.cursor};
//       }
//       const products = await Product.find(query).sort({createdAt:-1}).limit(limit);

//       // get next cursor
//       let nextCursor = null;

//       if(products.length === limit){
//         nextCursor = products[products.length - 1]._id;
//       }
//       return res.status(200).json(products);

//     }catch(error){
//         // req.flash("error", error.message);
//         return res.status(400).json({
//           success: false,
//           message: error.message,
//         });
//     }
// }
// // get single products
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      //req.flash("error", "Product not found");

      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      product,
    });
  } catch (error) {
    //req.flash("error", error.message);

    return res.status(400).json({
      error: error.message,
    });
  }
};

const Inventory = require("../models/inventory");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    const formattedProducts = await Promise.all(
      products.map(async (product) => {
        const inventory = await Inventory.findOne({
          product: product._id,
        });

        console.log(
  product.name,
  product.basePrice
);

        return {
          id: product._id,
          name: product.name,
          category: product.category,
          price: product.basePrice,
          stock: inventory ? inventory.stock : 0,
          sku: product.variants?.[0]?.sku || "",
          barcode: product.variants?.[0]?.barcode || "",
          taxRate: product.taxRate,
        };
      }),
    );

    return res.status(200).json(formattedProducts);
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (req.body.stock !== undefined) {
  await Inventory.findOneAndUpdate(
    { product: product._id },
    { stock: req.body.stock }
  );
}
    if (!product) {
      //req.flash("error", "Product not found");

      return res.status(404).json({
        error: "Product not found",
      });
    }

    //req.flash("success", "Product updated successfully");

    return res.status(200).json({
      product,
    });
  } catch (error) {
    //req.flash("error", error.message);

    return res.status(400).json({
      message: error.message,
    });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      //req.flash("error", "Product not found");

      return res.status(404).json({
        message: "Product not found",
      });
    }

    //req.flash("success", "Product deleted successfully");

    return res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    //req.flash("error", error.message);

    return res.status(400).json({
      message: error.message,
    });
  }
};

// Search Products
// exports.searchProducts = async (req,res) => {
//   try{
//     const {keyword, category} = req.query;
//     const query = {};
//     if(keyword){
//       query.$text = {$search: keyword};
//     };
//     if(category){
//       query.category = category;
//     }
//     const products = await Product.find(query);
//     return res.status(200).json({
//       products,
//     });
//   } catch (error) {
//     // req.flash("error", error.message);
//     return res.status(400).json({
//       error: error.message,
//     });
//   }
// }

exports.searchProducts = async (req, res) => {
  try {
    const keyword = req.query.q;

    const products = await Product.find({
      $or: [
        { name: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
        { brand: { $regex: keyword, $options: "i" } },
      ],
    });

    const formattedProducts = await Promise.all(
      products.map(async (product) => {
        const inventory = await Inventory.findOne({
          product: product._id,
        });

        return {
          id: product._id,
          name: product.name,
          category: product.category,
          price: product.basePrice,
          stock: inventory ? inventory.stock : 0,
          sku: product.variants?.[0]?.sku || "",
          barcode: product.variants?.[0]?.barcode || "",
          taxRate: product.taxRate,
        };
      }),
    );

    return res.status(200).json(formattedProducts);
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
