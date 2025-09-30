const express = require("express");
const router = express.Router();
const projectController = require("../Controllers/projectController");
const upload = require("../middlewares/upload");

router.get("/", projectController.getAll);
router.get("/:id", projectController.getById);
router.post("/", upload.single("image"), projectController.create);
router.put("/:id", upload.single("image"), projectController.update);
router.delete("/:id", projectController.remove);

module.exports = router;
