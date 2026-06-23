const express = require('express');
const router = express.Router();
const { aiDescription, currencyConvert, currencyRates, shippingEstimate } = require('../controllers/toolsController');
const { protect } = require('../middleware/auth');

// Tools are useful while logged out too (e.g. landing page demo), so left public.
router.post('/ai-description', aiDescription);
router.get('/currency', currencyConvert);
router.get('/currency/rates', currencyRates);
router.post('/shipping', shippingEstimate);

module.exports = router;
