module.exports = (sequelize, DataTypes) => {
  const Img = sequelize.define("Img", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: true, // agar faqat rasm bo‘lsa title shart bo‘lmasligi mumkin
    },

    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  return Img;
};