const { Like, User } = require("../models");

// CREATE
const createLike = async (req, res) => {
  try {
    const like = await Like.create(req.body);
    console.log("REQ BODY:", req.body);

    const likeWithUser = await Like.findByPk(like.id, {
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    res.status(201).json({
      message: "Like qo'shildi",
      data: likeWithUser,
    });
  } catch (error) {
    console.error("Like create error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL
const getLikes = async (req, res) => {
  try {
    const likes = await Like.findAll({
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    res.status(200).json(likes);
  } catch (error) {
    console.error("Like fetch all error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
const getLikeById = async (req, res) => {
  try {
    const like = await Like.findByPk(req.params.id, {
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    if (!like) {
      return res.status(404).json({
        message: "Like topilmadi",
      });
    }

    res.status(200).json(like);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE
const deleteLike = async (req, res) => {
  try {
    const like = await Like.findByPk(req.params.id);

    if (!like) {
      return res.status(404).json({
        message: "Like topilmadi",
      });
    }

    await like.destroy();

    res.status(200).json({
      message: "Like o'chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createLike,
  getLikes,
  getLikeById,
  deleteLike,
};