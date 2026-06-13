const router = require("express").Router();

const {
  createCart,
  getCarts,
  getCartById,
  deleteCart,
} = require("../controllers/cart.controller");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart API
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
 *     Cart:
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
 *         quantity:
 *           type: integer
 *           example: 1
 *         user:
 *           $ref: '#/components/schemas/User'
 */
/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Add Product To Cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Cart'
 *     responses:
 *       201:
 *         description: Product added to cart
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 */
router.post("/", createCart);

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get All Cart Products
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Cart'
 */
router.get("/", getCarts);

/**
 * @swagger
 * /cart/{id}:
 *   get:
 *     summary: Get Cart Product By Id
 *     tags: [Cart]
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
 *         description: Product not found
 */
router.get("/:id", getCartById);

/**
 * @swagger
 * /cart/{id}:
 *   delete:
 *     summary: Delete Product From Cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted from cart
 */
router.delete("/:id", deleteCart);

module.exports = router;