const express = require("express");
const router = express.Router();
const homeController = require("../Controllers/homeController");
const upload = require("../middlewares/upload");

router.get("/", homeController.getHome);
router.put(
  "/",
  upload.fields([
    { name: "heroImage", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  homeController.updateHome
);

module.exports = router;
