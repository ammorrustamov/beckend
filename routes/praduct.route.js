const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  deleteProduct,
} = require("../controllers/praduct.controller");

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - title
 *         - price
 *         - oldPrice
 *         - image
 *         - rating
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: HAVIT HV-G92 Gamepad
 *         price:
 *           type: number
 *           example: 120
 *         oldPrice:
 *           type: number
 *           example: 160
 *         image:
 *           type: string
 *           example: https://images.unsplash.com/photo-1511707171634-5f897ff02aa9
 *         rating:
 *           type: number
 *           example: 88
 */

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Yangi product qo'shish
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product yaratildi
 */
router.post("/", createProduct);

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Barcha productlarni olish
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Productlar ro'yxati
 */
router.get("/", getProducts);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Bitta productni olish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product topildi
 *       404:
 *         description: Product topilmadi
 */
router.get("/:id", getProductById);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Productni o'chirish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product o'chirildi
 *       404:
 *         description: Product topilmadi
 */
router.delete("/:id", deleteProduct);

module.exports = router;