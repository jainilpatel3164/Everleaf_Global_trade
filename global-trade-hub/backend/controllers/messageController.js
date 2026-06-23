const Message = require('../models/Message');
const User = require('../models/User');

// @desc    Send a message to another user
// @route   POST /api/messages
const sendMessage = async (req, res) => {
  try {
    const { recipientId, body, relatedRFQ, relatedProduct } = req.body;
    if (!recipientId || !body) {
      return res.status(400).json({ message: 'recipientId and body are required' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) return res.status(404).json({ message: 'Recipient not found' });

    const message = await Message.create({
      sender: req.user._id,
      recipient: recipientId,
      body,
      relatedRFQ: relatedRFQ || null,
      relatedProduct: relatedProduct || null,
    });

    res.status(201).json({ message });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get list of conversation threads (most recent message per contact)
// @route   GET /api/messages/threads
const getThreads = async (req, res) => {
  try {
    const userId = req.user._id;
    const messages = await Message.find({
      $or: [{ sender: userId }, { recipient: userId }],
    })
      .sort({ createdAt: -1 })
      .populate('sender', 'name email role')
      .populate('recipient', 'name email role');

    const threadMap = new Map();
    messages.forEach((msg) => {
      const otherUser =
        String(msg.sender._id) === String(userId) ? msg.recipient : msg.sender;
      const key = String(otherUser._id);
      if (!threadMap.has(key)) {
        threadMap.set(key, {
          contact: otherUser,
          lastMessage: msg.body,
          lastMessageAt: msg.createdAt,
          unread: !msg.isRead && String(msg.recipient._id) === String(userId),
        });
      }
    });

    res.json({ threads: Array.from(threadMap.values()) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get full conversation with a specific user
// @route   GET /api/messages/with/:userId
const getConversation = async (req, res) => {
  try {
    const userId = req.user._id;
    const otherUserId = req.params.userId;

    const messages = await Message.find({
      $or: [
        { sender: userId, recipient: otherUserId },
        { sender: otherUserId, recipient: userId },
      ],
    }).sort({ createdAt: 1 });

    // Mark messages from the other user as read
    await Message.updateMany(
      { sender: otherUserId, recipient: userId, isRead: false },
      { $set: { isRead: true } }
    );

    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { sendMessage, getThreads, getConversation };
