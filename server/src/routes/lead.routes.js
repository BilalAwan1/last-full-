/**
 * /api/leads routes
 */
const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { list, create, get, update, remove, updateStatus } = require("../controllers/lead.controller");

const router = express.Router();

// All lead endpoints require authentication
router.use(requireAuth);

// List with filters, pagination, sorting
router.get("/", list);

// Create a new lead
router.post("/", create);

// Read, update, delete a specific lead
router.get("/:id", get);
router.put("/:id", update);
router.delete("/:id", remove);

// Patch status
router.patch("/:id/status", updateStatus);

module.exports = router;

