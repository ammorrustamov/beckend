const { Swiper } = require("../models");

// CREATE
const createSwiper = async (req, res) => {
  try {
    const swiper = await Swiper.create(req.body);

    res.status(201).json(swiper);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL
const getSwipers = async (req, res) => {
  try {
    const swipers = await Swiper.findAll();

    res.status(200).json(swipers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
const getSwiperById = async (req, res) => {
  try {
    const swiper = await Swiper.findByPk(req.params.id);

    if (!swiper) {
      return res.status(404).json({
        message: "Swiper topilmadi",
      });
    }

    res.status(200).json(swiper);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
const deleteSwiper = async (req, res) => {
  try {
    const swiper = await Swiper.findByPk(req.params.id);

    if (!swiper) {
      return res.status(404).json({
        message: "Swiper topilmadi",
      });
    }

    await swiper.destroy();

    res.status(200).json({
      message: "Swiper o'chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSwiper,
  getSwipers,
  getSwiperById,
  deleteSwiper,
};