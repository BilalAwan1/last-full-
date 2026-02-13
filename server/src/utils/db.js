/**
 * MongoDB connection helper using Mongoose.
 */
const mongoose = require("mongoose");
const { env } = require("./env");

async function connectMongo() {
  // Mongoose recommended options
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGO_URI, {
    autoIndex: true,
    maxPoolSize: 10,
  });
  console.log("✅ Connected to MongoDB");
}

module.exports = { connectMongo };

