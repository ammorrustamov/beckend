const { Product } = require("../models");

// 1. CREATE PRODUCT (Mahsulot yaratish)
const createProduct = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    // Fronted-dan kelayotgan ma'lumotlarni bazadagi maydonlar bilan moslash
    // Siz yuborgan obyektda 'title' kelgan, bazada esa odatda 'name' yoki 'title' bo'ladi.
    // Agar bazangizda ustun nomi 'title' bo'lsa, req.body ni o'zini uzatsangiz ham bo'ladi:
    const product = await Product.create({
      title: req.body.title,
      price: req.body.price,
      oldPrice: req.body.oldPrice,
      image: req.body.image,
      rating: req.body.rating
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("PRODUCT CREATE ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// 2. GET ALL PRODUCTS (Barcha mahsulotlarni olish)
const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// 3. GET PRODUCT BY ID (Bitta mahsulotni ID bo'yicha olish)
const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product topilmadi",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("GET PRODUCT BY ID ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// 4. UPDATE PRODUCT (Mahsulotni tahrirlash - yangi qo'shildi)
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product topilmadi",
      });
    }

    await product.update({
      title: req.body.title,
      price: req.body.price,
      oldPrice: req.body.oldPrice,
      image: req.body.image,
      rating: req.body.rating
    });

    res.status(200).json(product);
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// 5. DELETE PRODUCT (Mahsulotni o'chirish)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product topilmadi",
      });
    }

    await product.destroy();

    res.status(200).json({
      message: "Product o'chirildi",
    });
  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct, // Eksportga qo'shildi
  deleteProduct,
};