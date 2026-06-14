const router = require("express").Router();

const {
  createLike,
  getLikes,
  getLikeById,
  deleteLike,
} = require("../controllers/Like.controller");

/**
 * @swagger
 * tags:
 *   name: Likes
 *   description: Like API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 *     Like:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         user_id:
 *           type: integer
 *           example: 1
 *         product_id:
 *           type: integer
 *           example: 321
 *         title:
 *           type: string
 *           example: "Smartphone"
 *         image:
 *           type: string
 *           example: "https://example.com/product.png"
 *         price:
 *           type: integer
 *           example: 250
 *         user:
 *           $ref: '#/components/schemas/User'
 */
/**
 * @swagger
 * /like:
 *   post:
 *     summary: Create Like
 *     tags: [Likes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Like'
 *     responses:
 *       201:
 *         description: Like created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Like'
 */
router.post("/", createLike);

/**
 * @swagger
 * /like:
 *   get:
 *     summary: Get All Likes
 *     tags: [Likes]
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Like'
 */
router.get("/", getLikes);

/**
 * @swagger
 * /like/{id}:
 *   get:
 *     summary: Get Like By Id
 *     tags: [Likes]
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
 *         description: Like not found
 */
router.get("/:id", getLikeById);

/**
 * @swagger
 * /like/{id}:
 *   delete:
 *     summary: Delete Like
 *     tags: [Likes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Like deleted
 */
router.delete("/:id", deleteLike);

module.exports = router;