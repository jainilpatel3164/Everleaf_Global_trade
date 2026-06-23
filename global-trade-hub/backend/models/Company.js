const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    logoUrl: { type: String, default: '' },
    country: { type: String, required: true },
    address: { type: String, default: '' },
    gstNumber: { type: String, default: '' },
    iecNumber: { type: String, default: '' },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, default: '' },
    website: { type: String, default: '' },
    exportCountries: [{ type: String }],
    yearEstablished: { type: Number, default: null },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
    rejectionReason: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
