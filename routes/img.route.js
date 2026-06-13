const router = require("express").Router();

const {
  createImg,
  getAllImgs,
  getImgById,
  updateImg,
  deleteImg,
} = require("../controllers/img.controller");

/**
 * @swagger
 * tags:
 *   name: Image
 *   description: Image API
 */

/**
 * @swagger
 * /img:
 *   post:
 *     summary: Add Image (URL orqali)
 *     tags: [Image]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               image:
 *                 type: string
 *     responses:
 *       201:
 *         description: Image created successfully
 */
router.post("/", createImg);

/**
 * @swagger
 * /img:
 *   get:
 *     summary: Get All Images
 *     tags: [Image]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", getAllImgs);

/**
 * @swagger
 * /img/{id}:
 *   get:
 *     summary: Get Image By Id
 *     tags: [Image]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not found
 */
router.get("/:id", getImgById);



/**
 * @swagger
 * /img/{id}:
 *   delete:
 *     summary: Delete Image
 *     tags: [Image]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted successfully
 */
router.delete("/:id", deleteImg);

module.exports = router;