const Skill = require('../models/Skill');

exports.getAll = async (req, res, next) => {
    try {
        res.json(await Skill.find());
    } catch (err) {
        next(err);
    }
};

// Create a new skill
exports.create = async (req, res, next) => {
    try {
        const s = new Skill(req.body);
        await s.save();
        res.status(201).json(s);
    } catch (err) {
        next(err);
    }
};

// Update a skill
exports.update = async (req, res, next) => {
    try {
        const s = await Skill.findById(req.params.id);
        if (!s) return res.status(404).json({ message: 'Not found' });
        Object.assign(s, req.body);
        await s.save();
        res.json(s);
    } catch (err) {
        next(err);
    }
};

// Delete a skill
exports.remove = async (req, res, next) => {
  try {
    const s = await Skill.findByIdAndDelete(req.params.id);
    if (!s) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    res.json({ message: 'Skill deleted successfully' });
  } catch (err) {
    next(err);
  }
};


// Get skills by category
exports.getByCategory = async (req, res, next) => {
    try {
        const { category } = req.params;
        const skills = await Skill.find({ category });
        res.json(skills);
    } catch (err) {
        next(err);
    }
};
