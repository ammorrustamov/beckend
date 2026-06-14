const router = require("express").Router();

const {
  createSwiper,
  getSwipers,
  getSwiperById,
  deleteSwiper,
} = require("../controllers/Swiper.controller");

/**
 * @swagger
 * tags:
 *   name: Swiper
 *   description: Swiper Management API
 */

/**
 * @swagger
 * /swiper:
 *   post:
 *     summary: Create Swiper
 *     tags: [Swiper]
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
 *         description: Swiper created successfully
 */
router.post("/", createSwiper);

/**
 * @swagger
 * /swiper:
 *   get:
 *     summary: Get All Swipers
 *     tags: [Swiper]
 *     responses:
 *       200:
 *         description: List of swipers
 */
router.get("/", getSwipers);

/**
 * @swagger
 * /swiper/{id}:
 *   get:
 *     summary: Get Swiper By ID
 *     tags: [Swiper]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Swiper found
 *       404:
 *         description: Swiper not found
 */
router.get("/:id", getSwiperById);

/**
 * @swagger
 * /swiper/{id}:
 *   delete:
 *     summary: Delete Swiper
 *     tags: [Swiper]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Swiper deleted successfully
 *       404:
 *         description: Swiper not found
 */
router.delete("/:id", deleteSwiper);

module.exports = router;