const RFQ = require('../models/RFQ');
const Product = require('../models/Product');

// @desc    Importer submits an RFQ for a product
// @route   POST /api/rfqs
const createRFQ = async (req, res) => {
  try {
    const { productId, requestedQuantity, targetPrice, destinationCountry, message } = req.body;

    if (!productId || !requestedQuantity || !destinationCountry) {
      return res.status(400).json({ message: 'productId, requestedQuantity and destinationCountry are required' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const rfq = await RFQ.create({
      importer: req.user._id,
      exporter: product.createdBy,
      company: product.company,
      product: product._id,
      requestedQuantity,
      targetPrice: targetPrice || null,
      destinationCountry,
      message: message || '',
    });

    res.status(201).json({ rfq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Exporter responds to an RFQ with a quotation
// @route   PUT /api/rfqs/:id/quote
const respondToRFQ = async (req, res) => {
  try {
    const rfq = await RFQ.findById(req.params.id);
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });
    if (String(rfq.exporter) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized to respond to this RFQ' });
    }

    const { unitPrice, currency, quantity, leadTimeDays, validUntil, terms } = req.body;
    if (!unitPrice || !quantity) {
      return res.status(400).json({ message: 'unitPrice and quantity are required' });
    }

    rfq.quotation = {
      unitPrice,
      currency: currency || 'USD',
      quantity,
      leadTimeDays: leadTimeDays || 0,
      validUntil: validUntil || null,
      terms: terms || '',
      respondedBy: req.user._id,
      respondedAt: new Date(),
    };
    rfq.status = 'quoted';
    await rfq.save();

    res.json({ rfq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Importer accepts or declines a quotation
// @route   PUT /api/rfqs/:id/status
const updateRFQStatus = async (req, res) => {
  try {
    const rfq = await RFQ.findById(req.params.id);
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });

    const isImporter = String(rfq.importer) === String(req.user._id);
    const isExporter = String(rfq.exporter) === String(req.user._id);
    if (!isImporter && !isExporter) {
      return res.status(403).json({ message: 'Not authorized to update this RFQ' });
    }

    const { status } = req.body;
    const allowed = ['accepted', 'declined', 'closed'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `status must be one of ${allowed.join(', ')}` });
    }

    rfq.status = status;
    await rfq.save();
    res.json({ rfq });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get RFQs sent by the logged-in importer
// @route   GET /api/rfqs/sent
const getSentRFQs = async (req, res) => {
  try {
    const rfqs = await RFQ.find({ importer: req.user._id })
      .populate('product', 'name images price currency')
      .populate('company', 'companyName country')
      .sort({ createdAt: -1 });
    res.json({ rfqs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get RFQs received by the logged-in exporter
// @route   GET /api/rfqs/received
const getReceivedRFQs = async (req, res) => {
  try {
    const rfqs = await RFQ.find({ exporter: req.user._id })
      .populate('product', 'name images price currency')
      .populate('importer', 'name email country')
      .sort({ createdAt: -1 });
    res.json({ rfqs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createRFQ, respondToRFQ, updateRFQStatus, getSentRFQs, getReceivedRFQs };
