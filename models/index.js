const sequelize = require("../configs/databese");
const { DataTypes } = require("sequelize");

const User = require("./User.models")(sequelize, DataTypes);
const Like = require("./Like.models")(sequelize, DataTypes);
const   Cart = require("./Cart.models")(sequelize, DataTypes);
const   Category = require("./Category.models")(sequelize, DataTypes);
const   Swiper = require("./Swiper.models")(sequelize, DataTypes);
const   img = require("./img.models")(sequelize, DataTypes);
const Product = require("./praduct.models")(sequelize, DataTypes);

User.hasMany(Cart, { foreignKey: "user_id" });
Cart.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(Like, { foreignKey: "user_id" });
Like.belongsTo(User, { foreignKey: "user_id" });

module.exports = {
  User,
  Like,
  Cart,
  Category,
  Swiper,
  img,
  Product,
};