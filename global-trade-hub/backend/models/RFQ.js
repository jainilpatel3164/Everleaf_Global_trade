const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema(
  {
    unitPrice: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    quantity: { type: Number, required: true },
    leadTimeDays: { type: Number, default: 0 },
    validUntil: { type: Date, default: null },
    terms: { type: String, default: '' },
    respondedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    respondedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const rfqSchema = new mongoose.Schema(
  {
    importer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    exporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    requestedQuantity: { type: Number, required: true },
    targetPrice: { type: Number, default: null },
    destinationCountry: { type: String, required: true },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'quoted', 'accepted', 'declined', 'closed'],
      default: 'pending',
    },
    quotation: { type: quotationSchema, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RFQ', rfqSchema);
