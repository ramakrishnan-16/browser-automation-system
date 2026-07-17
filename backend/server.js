const http = require("http");

const app = require("./app");

const connectDB = require("./config/db");
const env = require("./config/env");

const logger = require("./utils/logger");

const { Server } = require("socket.io");

const {
  initializeSocket,
} = require("./sockets/taskSocket");

/**
 * Connect MongoDB
 */
connectDB();

/**
 * Create HTTP Server
 */
const server = http.createServer(app);

/**
 * Socket.IO
 */
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

initializeSocket(io);

/**
 * Start Server
 */
server.listen(env.PORT, () => {
  logger.info(
    `Server running on port ${env.PORT}`
  );

  console.log(
    `🚀 Server running on port ${env.PORT}`
  );
});

/**
 * Handle Unhandled Promise Rejections
 */
process.on(
  "unhandledRejection",
  (error) => {
    logger.error(error);

    console.error(
      "Unhandled Rejection:",
      error.message
    );

    server.close(() => {
      process.exit(1);
    });
  }
);

/**
 * Handle Uncaught Exceptions
 */
process.on(
  "uncaughtException",
  (error) => {
    logger.error(error);

    console.error(
      "Uncaught Exception:",
      error.message
    );

    process.exit(1);
  }
);