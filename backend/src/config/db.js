const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const path = require('path');

/**
 * Connects to the MongoDB database using mongodb-memory-server 
 * so it works perfectly locally without requiring a manual MongoDB installation.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (mongoUri) {
    try {
      const conn = await mongoose.connect(mongoUri, {});
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.warn(`Failed to connect using MONGO_URI, falling back to memory server: ${error.message}`);
    }
  }

  try {
    // Use a project-local cache path to avoid permission issues with ~/.cache.
    const downloadDir = path.join(__dirname, '../../.cache/mongodb-binaries');

    const mongoServer = await MongoMemoryServer.create({
      binary: {
        downloadDir
      }
    });
    const uri = mongoServer.getUri();
    
    const conn = await mongoose.connect(uri, {});
    console.log(`MongoDB Connected (Memory Server): ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB (URI + memory server): ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
