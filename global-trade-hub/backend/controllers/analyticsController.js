const Company = require('../models/Company');
const Product = require('../models/Product');
const RFQ = require('../models/RFQ');
const User = require('../models/User');

// @desc    Exporter dashboard stats
// @route   GET /api/analytics/exporter
const getExporterAnalytics = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id });
    if (!company) {
      return res.json({
        totalInquiries: 0, productsListed: 0, ordersReceived: 0, revenue: 0,
        mostViewedProducts: [], monthlyInquiries: [],
      });
    }

    const [productsListed, totalInquiries, acceptedRFQs, mostViewedProducts] = await Promise.all([
      Product.countDocuments({ company: company._id }),
      RFQ.countDocuments({ exporter: req.user._id }),
      RFQ.find({ exporter: req.user._id, status: 'accepted' }),
      Product.find({ company: company._id }).sort({ viewCount: -1 }).limit(5).select('name viewCount'),
    ]);

    const revenue = acceptedRFQs.reduce((sum, rfq) => {
      if (rfq.quotation) return sum + rfq.quotation.unitPrice * rfq.quotation.quantity;
      return sum;
    }, 0);

    const monthlyInquiries = await monthlyCountsAggregate(RFQ, { exporter: req.user._id });

    res.json({
      totalInquiries,
      productsListed,
      ordersReceived: acceptedRFQs.length,
      revenue: Math.round(revenue * 100) / 100,
      mostViewedProducts,
      monthlyInquiries,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Importer dashboard stats
// @route   GET /api/analytics/importer
const getImporterAnalytics = async (req, res) => {
  try {
    const [totalRFQsSent, quoted, accepted, monthlyInquiries] = await Promise.all([
      RFQ.countDocuments({ importer: req.user._id }),
      RFQ.countDocuments({ importer: req.user._id, status: 'quoted' }),
      RFQ.countDocuments({ importer: req.user._id, status: 'accepted' }),
      monthlyCountsAggregate(RFQ, { importer: req.user._id }),
    ]);

    res.json({ totalRFQsSent, quoted, accepted, monthlyInquiries });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Admin platform-wide analytics
// @route   GET /api/analytics/admin
const getAdminAnalytics = async (req, res) => {
  try {
    const [
      totalUsers, totalExporters, totalImporters, totalCompanies,
      verifiedCompanies, totalProducts, approvedProducts, totalRFQs,
      mostViewedProducts, monthlyInquiries,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'exporter' }),
      User.countDocuments({ role: 'importer' }),
      Company.countDocuments(),
      Company.countDocuments({ verificationStatus: 'verified' }),
      Product.countDocuments(),
      Product.countDocuments({ approvalStatus: 'approved' }),
      RFQ.countDocuments(),
      Product.find().sort({ viewCount: -1 }).limit(5).select('name viewCount company').populate('company', 'companyName'),
      monthlyCountsAggregate(RFQ, {}),
    ]);

    const topImportingCountries = await RFQ.aggregate([
      { $group: { _id: '$destinationCountry', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      totalUsers,
      totalExporters,
      totalImporters,
      totalCompanies,
      verifiedCompanies,
      totalProducts,
      approvedProducts,
      totalRFQs,
      mostViewedProducts,
      topImportingCountries: topImportingCountries.map((c) => ({ country: c._id, count: c.count })),
      monthlyInquiries,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Helper: count documents grouped by year-month for the last 6 months
async function monthlyCountsAggregate(Model, matchFilter) {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const results = await Model.aggregate([
    { $match: { ...matchFilter, createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  return results.map((r) => ({
    label: `${r._id.year}-${String(r._id.month).padStart(2, '0')}`,
    count: r.count,
  }));
}

module.exports = { getExporterAnalytics, getImporterAnalytics, getAdminAnalytics };
