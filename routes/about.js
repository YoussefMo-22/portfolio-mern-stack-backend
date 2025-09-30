const express = require("express");
const router = express.Router();
const aboutController = require("../controllers/aboutController");
const upload = require("../middlewares/upload");

router.get("/", aboutController.getAbout);
router.put("/", aboutController.updateAbout);

module.exports = router;
