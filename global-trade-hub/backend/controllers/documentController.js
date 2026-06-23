const DocumentFile = require('../models/DocumentFile');
const Company = require('../models/Company');

// @desc    Upload a trade document
// @route   POST /api/documents
const uploadDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const { docType, title, relatedRFQ } = req.body;
    if (!docType || !title) {
      return res.status(400).json({ message: 'docType and title are required' });
    }

    const company = await Company.findOne({ owner: req.user._id });

    const doc = await DocumentFile.create({
      uploadedBy: req.user._id,
      company: company ? company._id : null,
      relatedRFQ: relatedRFQ || null,
      docType,
      title,
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      fileSizeKb: Math.round(req.file.size / 1024),
      mimeType: req.file.mimetype,
    });

    res.status(201).json({ document: doc });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    List documents uploaded by current user
// @route   GET /api/documents/mine
const getMyDocuments = async (req, res) => {
  try {
    const { docType, relatedRFQ } = req.query;
    const filter = { uploadedBy: req.user._id };
    if (docType) filter.docType = docType;
    if (relatedRFQ) filter.relatedRFQ = relatedRFQ;

    const documents = await DocumentFile.find(filter).sort({ createdAt: -1 });
    res.json({ documents });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Delete a document (owner only)
// @route   DELETE /api/documents/:id
const deleteDocument = async (req, res) => {
  try {
    const doc = await DocumentFile.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Document not found' });
    if (String(doc.uploadedBy) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized to delete this document' });
    }
    await doc.deleteOne();
    res.json({ message: 'Document deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { uploadDocument, getMyDocuments, deleteDocument };
