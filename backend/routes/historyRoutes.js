const express = require("express");

const router = express.Router();

const {
  getHistory,
  getHistoryById,
  deleteHistory,
  clearHistory,
} = require(
  "../controllers/historyController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

/**
 * Get All History
 * GET /api/history
 */
router.get(
  "/",
  protect,
  getHistory
);

/**
 * Get Single History Record
 * GET /api/history/:id
 */
router.get(
  "/:id",
  protect,
  getHistoryById
);

/**
 * Delete Single History Record
 * DELETE /api/history/:id
 */
router.delete(
  "/:id",
  protect,
  deleteHistory
);

/**
 * Clear All History
 * DELETE /api/history
 */
router.delete(
  "/",
  protect,
  clearHistory
);

module.exports = router;