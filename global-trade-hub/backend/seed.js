require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Company = require('./models/Company');
const Product = require('./models/Product');
const RFQ = require('./models/RFQ');

const run = async () => {
  await connectDB();
  console.log('Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Company.deleteMany({}),
    Product.deleteMany({}),
    RFQ.deleteMany({}),
  ]);

  console.log('Creating users...');
  const admin = await User.create({
    name: 'Platform Admin',
    email: 'admin@globaltradehub.com',
    password: 'Admin@123',
    role: 'admin',
    country: 'India',
  });

  const exporter1 = await User.create({
    name: 'Rajesh Mehta',
    email: 'exporter@globaltradehub.com',
    password: 'Exporter@123',
    role: 'exporter',
    country: 'India',
    phone: '+91-9876543210',
  });

  const exporter2 = await User.create({
    name: 'Aisha Khan',
    email: 'exporter2@globaltradehub.com',
    password: 'Exporter@123',
    role: 'exporter',
    country: 'India',
    phone: '+91-9123456780',
  });

  const importer1 = await User.create({
    name: 'John Carter',
    email: 'importer@globaltradehub.com',
    password: 'Importer@123',
    role: 'importer',
    country: 'USA',
    phone: '+1-202-555-0143',
  });

  console.log('Creating companies...');
  const company1 = await Company.create({
    owner: exporter1._id,
    companyName: 'Surat Textile Exports Pvt. Ltd.',
    description: 'Leading manufacturer and exporter of premium cotton and silk textiles from Surat, Gujarat.',
    country: 'India',
    address: 'Ring Road, Surat, Gujarat, India',
    gstNumber: '24ABCDE1234F1Z5',
    iecNumber: 'IEC0123456789',
    contactEmail: 'sales@surattextiles.example.com',
    contactPhone: '+91-9876543210',
    website: 'https://surattextiles.example.com',
    exportCountries: ['USA', 'UAE', 'Germany', 'United Kingdom'],
    yearEstablished: 2008,
    verificationStatus: 'verified',
  });
  exporter1.company = company1._id;
  await exporter1.save();

  const company2 = await Company.create({
    owner: exporter2._id,
    companyName: 'Khan Spices & Agro Exports',
    description: 'Exporters of premium Indian spices, pulses, and agro commodities, FSSAI certified.',
    country: 'India',
    address: 'APMC Market, Pune, Maharashtra, India',
    gstNumber: '27PQRSX5678G1Z2',
    iecNumber: 'IEC9876543210',
    contactEmail: 'export@khanspices.example.com',
    contactPhone: '+91-9123456780',
    exportCountries: ['UAE', 'Saudi Arabia', 'United Kingdom'],
    yearEstablished: 2015,
    verificationStatus: 'pending',
  });
  exporter2.company = company2._id;
  await exporter2.save();

  console.log('Creating products...');
  const products = await Product.insertMany([
    {
      company: company1._id,
      createdBy: exporter1._id,
      name: 'Premium Cotton Bedsheet Set (King Size)',
      category: 'Home Textiles',
      description:
        'Sourced for global buyers, our Premium Cotton Bedsheet Set is offered as a premium home textiles product, manufactured with export-grade materials and strict quality checks. 100% combed cotton, 300 thread count, available in 20+ colorways. Custom packaging and private labeling available on request.',
      images: [],
      moq: 500,
      moqUnit: 'sets',
      price: 8.5,
      currency: 'USD',
      weightPerUnitKg: 1.2,
      exportAvailability: true,
      exportCountries: ['USA', 'UAE', 'Germany', 'United Kingdom'],
      stockQuantity: 15000,
      hsCode: '630231',
      approvalStatus: 'approved',
      viewCount: 124,
    },
    {
      company: company1._id,
      createdBy: exporter1._id,
      name: 'Pure Silk Saree - Banarasi Weave',
      category: 'Apparel & Fabrics',
      description:
        'Engineered for international trade, Pure Silk Saree is offered as a premium apparel & fabrics product, manufactured with consistent quality and reliable supply. Handwoven Banarasi silk with zari work. Ideal for wholesalers and boutique retailers seeking a dependable overseas supplier.',
      images: [],
      moq: 50,
      moqUnit: 'pieces',
      price: 42,
      currency: 'USD',
      weightPerUnitKg: 0.4,
      exportAvailability: true,
      exportCountries: ['USA', 'UAE', 'United Kingdom'],
      stockQuantity: 2200,
      hsCode: '500720',
      approvalStatus: 'approved',
      viewCount: 87,
    },
    {
      company: company2._id,
      createdBy: exporter2._id,
      name: 'Whole Green Cardamom (Grade AAA)',
      category: 'Spices & Agro',
      description:
        'Backed by rigorous quality control, Whole Green Cardamom is offered as a premium spices & agro product, manufactured with compliance with international trade standards. Sun-dried, hand-sorted, aflatoxin tested. Available for bulk orders with flexible MOQ and competitive pricing tailored for importers.',
      images: [],
      moq: 100,
      moqUnit: 'kg',
      price: 18.75,
      currency: 'USD',
      weightPerUnitKg: 1,
      exportAvailability: true,
      exportCountries: ['UAE', 'Saudi Arabia', 'United Kingdom'],
      stockQuantity: 4000,
      hsCode: '090830',
      approvalStatus: 'approved',
      viewCount: 203,
    },
    {
      company: company2._id,
      createdBy: exporter2._id,
      name: 'Basmati Rice 1121 (Extra Long Grain)',
      category: 'Spices & Agro',
      description:
        'Trusted by importers across multiple regions, Basmati Rice 1121 is offered as a premium spices & agro product, manufactured with durability suited for long-distance shipping. Aged 12 months, extra-long grain, low broken %. Custom packaging, private labeling and OEM options available on request.',
      images: [],
      moq: 1000,
      moqUnit: 'kg',
      price: 1.35,
      currency: 'USD',
      weightPerUnitKg: 1,
      exportAvailability: true,
      exportCountries: ['UAE', 'Saudi Arabia'],
      stockQuantity: 50000,
      hsCode: '100630',
      approvalStatus: 'pending',
      viewCount: 41,
    },
  ]);

  console.log('Creating sample RFQ...');
  await RFQ.create({
    importer: importer1._id,
    exporter: exporter1._id,
    company: company1._id,
    product: products[0]._id,
    requestedQuantity: 2000,
    targetPrice: 8,
    destinationCountry: 'USA',
    message: 'Interested in a recurring monthly order. Please share your best FOB price.',
    status: 'pending',
  });

  console.log('\nSeed complete! Demo accounts:');
  console.log('  Admin    -> admin@globaltradehub.com / Admin@123');
  console.log('  Exporter -> exporter@globaltradehub.com / Exporter@123 (verified company)');
  console.log('  Exporter -> exporter2@globaltradehub.com / Exporter@123 (pending company)');
  console.log('  Importer -> importer@globaltradehub.com / Importer@123');

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
