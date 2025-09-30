const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema({
    bio: String,
    highlights: [String],
    experience: [
        {
            title: String,
            company: String,
            from: String,
            to: String,
            description: String
        }
    ],
    education: [
        { degree: String, institution: String, from: String, to: String }
    ],
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('About', AboutSchema);
