const express = require("express")
const cors = require("cors")
require("dotenv").config()

const sequelize = require("./configs/databese")
const setupSwagger = require('./swagger/swagger')
const app = express()
//

//
// middlewares
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))
app.use(cors())

// routes
const userRouter = require("./routes/User.route");
app.use("/user", userRouter);
// const SearchRoute = require("./routes/Search.route");
// app.use("/search", SearchRoute);
const likeRouter = require("./routes/Like.route");
app.use("/like", likeRouter);
const cartRouter = require("./routes/Cart.route");
app.use("/cart", cartRouter);
const categoryRouter = require("./routes/Category.route");

app.use("/category", categoryRouter);
// const hoursRouter = require("./routes/hours.route");

// app.use("/hours", hoursRouter);
const swiperRouter = require("./routes/Swiper.route");
const imgRoutes = require("./routes/img.route");

app.use("/img", imgRoutes);

app.use("/swiper", swiperRouter);
const productRoutes = require("./routes/praduct.route");

app.use("/products", productRoutes);
setupSwagger(app)
// server
const PORT = process.env.PORT || 3000

sequelize.authenticate().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
});