const express = require('express');
const router = express.Router();
const { getExporterAnalytics, getImporterAnalytics, getAdminAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get('/exporter', protect, authorize('exporter'), getExporterAnalytics);
router.get('/importer', protect, authorize('importer'), getImporterAnalytics);
router.get('/admin', protect, authorize('admin'), getAdminAnalytics);

module.exports = router;
