const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/global_trade_hub';
    await mongoose.connect(uri);
    console.log('MongoDB connected:', uri);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.error('Tip: make sure MongoDB is running locally, or set MONGO_URI in .env to an Atlas connection string.');
    process.exit(1);
  }
};

module.exports = connectDB;
