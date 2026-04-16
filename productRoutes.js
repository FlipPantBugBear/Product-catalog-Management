const express = require("express");
const router = express.Router();
const Product = require("../models/product");

// GET PRODUCTS WITH SEARCH + PAGINATION
router.get("/products", async (req, res) => {
  try {

    const search = req.query.search || "";
    const page = req.query.page || 1;
    const limit = 5;

    const query = {
      name: { $regex: search, $options: "i" }
    };

    const products = await Product.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(products);

  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;
// UPDATE PRODUCT
router.put("/products/:id", async (req, res) => {
  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedProduct);

  } catch (error) {
    res.status(500).json(error);
  }
});
// DELETE PRODUCT
router.delete("/products/:id", async (req, res) => {
  try {

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json(error);
  }
});