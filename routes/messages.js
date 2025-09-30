const express = require('express');
const router = express.Router();
const messageController = require('../Controllers/messageController');

router.post('/', messageController.create);
router.get('/', messageController.getAll);
router.delete('/:id', messageController.remove);

module.exports = router;
