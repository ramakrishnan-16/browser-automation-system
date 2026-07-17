const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const historyRoutes = require("./routes/historyRoutes");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

const app = express();

/**
 * Middlewares
 */

// CORS
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// JSON Parser
app.use(express.json());

// Form Data Parser
app.use(
  express.urlencoded({
    extended: true,
  })
);

// Request Logger
app.use(morgan("dev"));

/**
 * Static Files
 */
app.use(
  "/uploads",
  express.static("uploads")
);

/**
 * Health Check
 */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "Browser Automation Agent API Running",
  });
});

/**
 * API Routes
 */
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/tasks",
  taskRoutes
);

app.use(
  "/api/history",
  historyRoutes
);

/**
 * Error Handling
 */
app.use(notFound);
app.use(errorHandler);

module.exports = app;