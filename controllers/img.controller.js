const { img } = require("../models");

// CREATE
exports.createImg = async (req, res) => {
  try {
    const { title, image } = req.body;

    if (!title || !image) {
      return res.status(400).json({
        message: "title yoki image yo‘q",
      });
    }

    const newImg = await img.create({
      title,
      image,
    });

    res.status(201).json(newImg);
  } catch (error) {
    console.log("CREATE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET ALL
exports.getAllImgs = async (req, res) => {
  try {
    const imgs = await img.findAll();
    res.json(imgs);
  } catch (error) {
    console.log("GET ALL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET ONE
exports.getImgById = async (req, res) => {
  try {
    const data = await img.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Topilmadi" });
    }

    res.json(data);
  } catch (error) {
    console.log("GET BY ID ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE
exports.deleteImg = async (req, res) => {
  try {
    const data = await img.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Topilmadi" });
    }

    await data.destroy();

    res.json({ message: "O‘chirildi" });
  } catch (error) {
    console.log("DELETE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};