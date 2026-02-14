import serverless from "serverless-http";
import { connectMongo } from "./utils/db.js";
import app from "./app.js";

let handler;

export default async function (req, res) {
  if (!handler) {
    try {
      await connectMongo();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Failed to connect to MongoDB:", err);
    }
    handler = serverless(app);
  }
  return handler(req, res);
}

