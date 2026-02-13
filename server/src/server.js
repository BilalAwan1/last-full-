/**
 * Entry point for the backend server.
 * - Loads environment variables
 * - Connects to MongoDB
 * - Starts Express HTTP server
 */
require("dotenv").config();
const { connectMongo } = require("./utils/db");
const app = require("./app");
const { env } = require("./utils/env");

const PORT = env.PORT;

// Start the server only after successful MongoDB connection
connectMongo()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to start server due to DB error:", err);
    process.exit(1);
  });

