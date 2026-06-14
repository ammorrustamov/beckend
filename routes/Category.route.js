const router = require("express").Router();

const {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
} = require("../controllers/Category.controller");

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category API
 */

/**
 * @swagger
 * /category:
 *   post:
 *     summary: Create Category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               image:
 *                 type: string
 *     responses:
 *       201:
 *         description: Category created
 */
router.post("/", createCategory);

/**
 * @swagger
 * /category:
 *   get:
 *     summary: Get All Categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", getCategories);

/**
 * @swagger
 * /category/{id}:
 *   get:
 *     summary: Get Category By Id
 *     tags: [Categories]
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
 *         description: Category not found
 */
router.get("/:id", getCategoryById);

/**
 * @swagger
 * /category/{id}:
 *   delete:
 *     summary: Delete Category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Category deleted
 *       404:
 *         description: Category not found
 */
router.delete("/:id", deleteCategory);

module.exports = router;