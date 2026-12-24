const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === 'YOUR_MONGODB_ATLAS_CONNECTION_STRING') {
    console.error(
      'MongoDB Error: MONGO_URI is missing or still set to the placeholder value in backend/.env.'
    );
    console.error(
      'Please replace YOUR_MONGODB_ATLAS_CONNECTION_STRING with your actual MongoDB Atlas connection string.'
    );
    process.exit(1);
  }

  mongoose.connection.on('error', (err) => {
    console.error(`MongoDB Runtime Error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
  });

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: 'CampusComplaintDB',
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      `MongoDB Atlas Connected: ${conn.connection.host} (Database: ${conn.connection.name})`
    );
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Failed: ${error.message}`);
    console.error(
      'Check your MONGO_URI credentials, cluster status, and MongoDB Atlas Network Access (IP allowlist).'
    );
    process.exit(1);
  }
};

module.exports = connectDB;
