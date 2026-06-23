const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'General', trim: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    moq: { type: Number, required: true, default: 1 }, // Minimum Order Quantity
    moqUnit: { type: String, default: 'units' },
    price: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    weightPerUnitKg: { type: Number, default: 1 },
    exportAvailability: { type: Boolean, default: true },
    exportCountries: [{ type: String }],
    stockQuantity: { type: Number, default: 0 },
    hsCode: { type: String, default: '' }, // Harmonized System code for customs
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    rejectionReason: { type: String, default: '' },
    viewCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
