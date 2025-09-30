const Home = require("../models/Home");

exports.getHome = async (req, res, next) => {
  try {
    res.json(await Home.findOne());
  } catch (err) {
    next(err);
  }
};

exports.updateHome = async (req, res, next) => {
  try {
    const data = { ...req.body };

    if (data.socials) {
      try {
        data.socials = JSON.parse(data.socials);
      } catch (e) {
        console.error("❌ Failed to parse socials JSON:", e);
        data.socials = [];
      }
    }

    let doc = await Home.findOne();
    if (!doc) {
      doc = new Home(data);
    } else {
      Object.assign(doc, data);
    }

    if (req.files?.heroImage) {
      doc.heroImage = `/uploads/${req.files.heroImage[0].filename}`;
    }
    if (req.files?.resume) {
      doc.resumeUrl = `/uploads/${req.files.resume[0].filename}`;
    }

    await doc.save();
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

