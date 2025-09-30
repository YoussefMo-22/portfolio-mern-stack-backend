const express = require('express');
const router = express.Router();
const skillController = require('../Controllers/skillController');

// Get all skills
router.get('/', skillController.getAll);

// Get skills by category
router.get('/category/:category', skillController.getByCategory);

// Create new skill
router.post('/', skillController.create);

// Update a skill
router.put('/:id', skillController.update);

// Delete a skill
router.delete('/:id', skillController.remove);

module.exports = router;
