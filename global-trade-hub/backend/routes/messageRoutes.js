const express = require('express');
const router = express.Router();
const { sendMessage, getThreads, getConversation } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.post('/', protect, sendMessage);
router.get('/threads', protect, getThreads);
router.get('/with/:userId', protect, getConversation);

module.exports = router;
