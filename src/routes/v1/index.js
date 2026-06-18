const express = require("express");
const router = express.Router();
const userRouter = require("./users.routes.js");
const productRouter = require("./products.routes.js");

router.use("/users", userRouter);
router.use("/products", productRouter);

module.exports = router;