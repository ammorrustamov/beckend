const { Cart, User } = require("../models");

const createCart = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const cart = await Cart.create(req.body);
    const cartWithUser = await Cart.findByPk(cart.id, {
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    res.status(201).json(cartWithUser);
  } catch (error) {
    console.log("CART ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll({
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });
    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart topilmadi" });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);

    if (!cart) {
      return res.status(404).json({ message: "Cart topilmadi" });
    }

    await cart.destroy();

    res.status(200).json({
      message: "Cart o'chirildi",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCart,
  getCarts,
  getCartById,
  deleteCart,
};