const router = require("express").Router();

const {
  createUser,
  getUsers,
  getUserById,
  deleteUser,
} = require("../controllers/user.controller");

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User API
 */

/**
 * @swagger
 * /user/create:
 *   post:
 *     summary: Create User
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string

 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */
router.post("/create", createUser);

/**
 * @swagger
 * /user/get:
 *   get:
 *     summary: Get All Users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/get", getUsers);

/**
 * @swagger
 * /user/get/{id}:
 *   get:
 *     summary: Get User By Id
 *     tags: [Users]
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
 *         description: User not found
 */
router.get("/get/:id", getUserById);


/**
 * @swagger
 * /user/delete/{id}:
 *   delete:
 *     summary: Delete User
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete("/delete/:id", deleteUser);

module.exports = router;