/**
 * Express application configuration:
 * - CORS
 * - JSON body parsing
 * - Logging
 * - Routes mounting
 * - 404 and error handling
 */
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const { env } = require("./utils/env");
const { apiResponse } = require("./utils/response");

// Routers
const authRouter = require("./routes/auth.routes");
const leadRouter = require("./routes/lead.routes");

const app = express();

// CORS configuration to allow React + Tailwind frontend
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Helpful middlewares
app.use(express.json({ limit: "1mb" })); // Parse JSON bodies
app.use(cookieParser()); // If you decide to use cookies for auth
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev")); // Request logging

// Health check endpoint
app.get("/api/health", (req, res) => {
  return res.status(200).json(apiResponse(true, { status: "ok" }, "Server is healthy"));
});

// Mount feature routers under /api
app.use("/api/auth", authRouter);
app.use("/api/leads", leadRouter);

// 404 handler for unknown API routes
app.use((req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json(apiResponse(false, null, "Endpoint not found"));
  }
  next();
});

// Global error handler
// Ensures all errors return JSON responses consistently
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  const errors = err.errors || undefined;
  if (env.NODE_ENV !== "production") {
    console.error("Error:", err);
  }
  return res.status(status).json(apiResponse(false, null, message, errors));
});

module.exports = app;

