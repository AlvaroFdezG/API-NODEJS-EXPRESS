const express = require("express");
const router = express.Router();
const productController = require("./../../controllers/products.controllers.js");
const validate = require("../../middlewares/validate.js");
const { productParamsSchema, productBodySchema } = require("../../schemas/products.schema.js");

router.get("/", productController.list);
router.get("/:id", validate(productParamsSchema, "params"), productController.getProduct);
router.post("/", validate(productBodySchema,"body"), productController.createProduct);
router.put("/:id", validate(productParamsSchema, "params"), validate(productBodySchema ,"body"), productController.updateProduct);
router.delete("/:id", validate(productParamsSchema, "params"), productController.deleteProduct);

module.exports = router