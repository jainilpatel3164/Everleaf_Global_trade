const express = require('express');
const router = express.Router();
const {
  listAllCompanies, verifyCompany, listAllProducts, approveProduct,
  listAllUsers, setUserActiveStatus,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.use(protect, authorize('admin'));

router.get('/companies', listAllCompanies);
router.put('/companies/:id/verify', verifyCompany);
router.get('/products', listAllProducts);
router.put('/products/:id/approve', approveProduct);
router.get('/users', listAllUsers);
router.put('/users/:id/status', setUserActiveStatus);

module.exports = router;
