const Product = require('../models/Product');
const Company = require('../models/Company');

// @desc    Add a new product (exporter only, must have a company)
// @route   POST /api/products
const createProduct = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id });
    if (!company) {
      return res.status(400).json({ message: 'Register your company before adding products' });
    }

    const {
      name, category, description, moq, moqUnit, price, currency,
      weightPerUnitKg, exportAvailability, exportCountries, stockQuantity, hsCode,
    } = req.body;

    if (!name || !description || !price || !moq) {
      return res.status(400).json({ message: 'name, description, price and moq are required' });
    }

    const images = (req.files || []).map((f) => `/uploads/${f.filename}`);

    const product = await Product.create({
      company: company._id,
      createdBy: req.user._id,
      name,
      category,
      description,
      images,
      moq,
      moqUnit,
      price,
      currency,
      weightPerUnitKg,
      exportAvailability,
      exportCountries: exportCountries ? JSON.parse(typeof exportCountries === 'string' ? exportCountries : JSON.stringify(exportCountries)) : [],
      stockQuantity,
      hsCode,
    });

    res.status(201).json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update a product (owner only)
// @route   PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (String(product.createdBy) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this product' });
    }

    const editableFields = [
      'name', 'category', 'description', 'moq', 'moqUnit', 'price', 'currency',
      'weightPerUnitKg', 'exportAvailability', 'exportCountries', 'stockQuantity',
      'hsCode', 'isActive',
    ];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((f) => `/uploads/${f.filename}`);
      product.images = [...product.images, ...newImages];
    }

    // Editing resets approval (admin should re-check)
    if (product.approvalStatus === 'approved') {
      product.approvalStatus = 'pending';
    }

    await product.save();
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Delete a product (owner only)
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (String(product.createdBy) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }
    await product.deleteOne();
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get products belonging to the logged-in exporter (inventory view)
// @route   GET /api/products/mine
const getMyProducts = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id });
    if (!company) return res.json({ products: [] });
    const products = await Product.find({ company: company._id }).sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Search/browse approved products (importer-facing catalog)
// @route   GET /api/products
const searchProducts = async (req, res) => {
  try {
    const { q, category, country, minPrice, maxPrice, page = 1, limit = 12 } = req.query;

    const filter = { approvalStatus: 'approved', isActive: true, exportAvailability: true };
    if (q) filter.$text = { $search: q };
    if (category) filter.category = category;
    if (country) filter.exportCountries = country;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('company', 'companyName country verificationStatus')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get single product detail (increments view count)
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'company',
      'companyName country verificationStatus contactEmail contactPhone'
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });

    product.viewCount += 1;
    await product.save();

    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  getMyProducts,
  searchProducts,
  getProductById,
};
