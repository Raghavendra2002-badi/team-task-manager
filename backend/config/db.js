const mongoose = require('mongoose');

/**
 * Establishes a connection to MongoDB.
 * In Mongoose 6+, useNewUrlParser and useUnifiedTopology are 
 * always true and no longer need to be passed as options.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB; 