const mongoose = require('mongoose');

const SocialSchema = new mongoose.Schema({ name: String, url: String });

const HomeSchema = new mongoose.Schema({
    heroTitle: { type: String, required: true },
    heroSubtitle: String,
    intro: String,
    heroImage: String,
    socials: { type: [SocialSchema], default: [] },
    resumeUrl: String,
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Home', HomeSchema);
