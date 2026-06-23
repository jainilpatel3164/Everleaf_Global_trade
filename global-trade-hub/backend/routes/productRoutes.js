const express = require('express');
const router = express.Router();
const {
  createProduct, updateProduct, deleteProduct, getMyProducts, searchProducts, getProductById,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const upload = require('../middleware/upload');

router.get('/', searchProducts);
router.get('/mine', protect, authorize('exporter'), getMyProducts);
router.post('/', protect, authorize('exporter'), upload.array('images', 5), createProduct);
router.put('/:id', protect, authorize('exporter', 'admin'), upload.array('images', 5), updateProduct);
router.delete('/:id', protect, authorize('exporter', 'admin'), deleteProduct);
router.get('/:id', getProductById);

module.exports = router;
