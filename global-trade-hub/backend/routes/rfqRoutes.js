const express = require('express');
const router = express.Router();
const {
  createRFQ, respondToRFQ, updateRFQStatus, getSentRFQs, getReceivedRFQs,
} = require('../controllers/rfqController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.post('/', protect, authorize('importer'), createRFQ);
router.get('/sent', protect, authorize('importer'), getSentRFQs);
router.get('/received', protect, authorize('exporter'), getReceivedRFQs);
router.put('/:id/quote', protect, authorize('exporter'), respondToRFQ);
router.put('/:id/status', protect, authorize('importer', 'exporter'), updateRFQStatus);

module.exports = router;
