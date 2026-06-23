const Company = require('../models/Company');
const User = require('../models/User');

// @desc    Register a company (exporter only, one company per user)
// @route   POST /api/companies
const createCompany = async (req, res) => {
  try {
    if (req.user.company) {
      return res.status(409).json({ message: 'You have already registered a company' });
    }

    const {
      companyName, description, country, address, gstNumber, iecNumber,
      contactEmail, contactPhone, website, exportCountries, yearEstablished,
    } = req.body;

    if (!companyName || !country || !contactEmail) {
      return res.status(400).json({ message: 'companyName, country and contactEmail are required' });
    }

    const company = await Company.create({
      owner: req.user._id,
      companyName,
      description,
      country,
      address,
      gstNumber,
      iecNumber,
      contactEmail,
      contactPhone,
      website,
      exportCountries: exportCountries || [],
      yearEstablished: yearEstablished || null,
    });

    req.user.company = company._id;
    await req.user.save();

    res.status(201).json({ company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get the logged-in exporter's own company
// @route   GET /api/companies/me
const getMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id });
    if (!company) return res.status(404).json({ message: 'No company registered yet' });
    res.json({ company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update own company profile
// @route   PUT /api/companies/me
const updateMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id });
    if (!company) return res.status(404).json({ message: 'No company registered yet' });

    const editableFields = [
      'companyName', 'description', 'logoUrl', 'country', 'address', 'gstNumber',
      'iecNumber', 'contactEmail', 'contactPhone', 'website', 'exportCountries', 'yearEstablished',
    ];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) company[field] = req.body[field];
    });

    // Editing resets verification (admin should re-check)
    if (company.verificationStatus === 'verified') {
      company.verificationStatus = 'pending';
    }

    await company.save();
    res.json({ company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get a public company profile by id (for importers browsing)
// @route   GET /api/companies/:id
const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json({ company });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    List verified companies (directory)
// @route   GET /api/companies
const listCompanies = async (req, res) => {
  try {
    const { country } = req.query;
    const filter = { verificationStatus: 'verified' };
    if (country) filter.country = country;
    const companies = await Company.find(filter).sort({ createdAt: -1 });
    res.json({ companies });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createCompany, getMyCompany, updateMyCompany, getCompanyById, listCompanies };
