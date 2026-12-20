const mongoose = require('mongoose');

const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('MONGO_URI is required to connect to MongoDB');
  }

  const conn = await mongoose.connect(mongoUri);
  return conn;
};

module.exports = { connectDB };
