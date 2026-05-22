const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // .env file-la irukka MONGO_URI a use panni connect pandrom
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`🚀 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Error vantha server-a stop pannidum
  }
};

module.exports = connectDB;
