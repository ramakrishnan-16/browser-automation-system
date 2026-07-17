const express = require("express");

const router =
  express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  executeTask,
  deleteTask,
} = require(
  "../controllers/taskController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  protect,
  createTask
);

router.get(
  "/",
  protect,
  getTasks
);

router.get(
  "/:id",
  protect,
  getTaskById
);

router.post(
  "/:id/execute",
  protect,
  executeTask
);

router.delete(
  "/:id",
  protect,
  deleteTask
);

module.exports = router;