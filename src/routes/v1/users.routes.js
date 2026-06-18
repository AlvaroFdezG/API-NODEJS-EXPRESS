const express = require("express");
const router = express.Router();
const userController = require("./../../controllers/users.controllers.js");
const { idParamSchema, userBodySchema } = require("./../../schemas/users.schemas.js");
const validate = require("./../../middlewares/validate.js");

router.get("/", userController.list);
router.get("/:id", validate(idParamSchema, "params"), userController.getUser);
router.post("/", validate(userBodySchema, "body"), userController.createUser);
router.put("/:id", validate(idParamSchema, "params"), userController.updateUser);
router.delete("/:id", validate(idParamSchema, "params"), userController.deleteUser);

module.exports = router;