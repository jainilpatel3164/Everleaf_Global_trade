const mongoose = require('mongoose');

const documentFileSchema = new mongoose.Schema(
  {
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null },
    relatedRFQ: { type: mongoose.Schema.Types.ObjectId, ref: 'RFQ', default: null },
    docType: {
      type: String,
      enum: ['invoice', 'packing_list', 'certificate', 'export_document', 'other'],
      required: true,
    },
    title: { type: String, required: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileSizeKb: { type: Number, default: 0 },
    mimeType: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DocumentFile', documentFileSchema);
