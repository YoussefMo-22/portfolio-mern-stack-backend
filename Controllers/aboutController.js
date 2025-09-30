const About = require("../models/About");

exports.getAbout = async (req, res, next) => {
  try {
    res.json(await About.findOne());
  } catch (err) {
    next(err);
  }
};

exports.updateAbout = async (req, res, next) => {
  try {
    const data = req.body;
    let doc = await About.findOne();
    if (!doc) doc = new About(data);
    else Object.assign(doc, data);

    await doc.save();
    res.json(doc);
  } catch (err) {
    next(err);
  }
};
