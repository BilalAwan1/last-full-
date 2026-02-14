import dotenv from "dotenv";
dotenv.config();
import { connectMongo } from "../api/utils/db.js";
import app from "../api/app.js";

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`API server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
