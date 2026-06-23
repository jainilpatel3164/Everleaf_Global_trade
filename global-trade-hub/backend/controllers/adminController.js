const Company = require('../models/Company');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    List companies pending/any verification status
// @route   GET /api/admin/companies
const listAllCompanies = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { verificationStatus: status } : {};
    const companies = await Company.find(filter).populate('owner', 'name email').sort({ createdAt: -1 });
    res.json({ companies });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Verify or reject a company
// @route   PUT /api/admin/companies/:id/verify
const verifyCompany = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;
    if (!['verified', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: 'status must be verified, rejected or pending' });
    }

    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });

    company.verificationStatus = status;
    company.rejectionReason = status === 'rejected' ? rejectionReason || '' : '';
    await company.save();

    res.json({ company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    List products pending/any approval status
// @route   GET /api/admin/products
const listAllProducts = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { approvalStatus: status } : {};
    const products = await Product.find(filter)
      .populate('company', 'companyName country')
      .sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Approve or reject a product
// @route   PUT /api/admin/products/:id/approve
const approveProduct = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: 'status must be approved, rejected or pending' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    product.approvalStatus = status;
    product.rejectionReason = status === 'rejected' ? rejectionReason || '' : '';
    await product.save();

    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    List all users
// @route   GET /api/admin/users
const listAllUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const filter = role ? { role } : {};
    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Activate/deactivate a user account
// @route   PUT /api/admin/users/:id/status
const setUserActiveStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (String(user._id) === String(req.user._id)) {
      return res.status(400).json({ message: 'You cannot deactivate your own account' });
    }

    user.isActive = !!isActive;
    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  listAllCompanies,
  verifyCompany,
  listAllProducts,
  approveProduct,
  listAllUsers,
  setUserActiveStatus,
};
