const express = require('express');
const router = express.Router();
const { uploadDocument, getMyDocuments, deleteDocument } = require('../controllers/documentController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', protect, upload.single('file'), uploadDocument);
router.get('/mine', protect, getMyDocuments);
router.delete('/:id', protect, deleteDocument);

module.exports = router;
