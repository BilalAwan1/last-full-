const serverless = require("serverless-http");
require("dotenv").config();

const { connectMongo } = require("../src/utils/db");
const app = require("../src/app");

let handler;

module.exports = async (req, res) => {
  // Ensure MongoDB is connected once per cold start
  if (!handler) {
    try {
      await connectMongo();
    } catch (err) {
      console.error("Failed to connect to MongoDB:", err);
      // Proceed; the app's error handler will return a JSON error response
    }
    handler = serverless(app);
  }
  return handler(req, res);
};

