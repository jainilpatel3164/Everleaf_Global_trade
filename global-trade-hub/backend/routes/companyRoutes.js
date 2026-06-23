const express = require('express');
const router = express.Router();
const {
  createCompany, getMyCompany, updateMyCompany, getCompanyById, listCompanies,
} = require('../controllers/companyController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get('/', listCompanies);
router.get('/me', protect, authorize('exporter'), getMyCompany);
router.put('/me', protect, authorize('exporter'), updateMyCompany);
router.post('/', protect, authorize('exporter'), createCompany);
router.get('/:id', getCompanyById);

module.exports = router;
