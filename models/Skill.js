const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    level: { type: Number, min: 0, max: 100 },
    category: {
        type: String,
        enum: ['Frontend', 'Backend'],
        required: true
    },
});

module.exports = mongoose.model('Skill', SkillSchema);
