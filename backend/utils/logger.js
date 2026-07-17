const winston = require("winston");
const fs = require("fs");
const path = require("path");

// Create logs directory
const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, {
    recursive: true,
  });
}

const logger = winston.createLogger({
  level: "info",

  format: winston.format.combine(
    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),

    winston.format.errors({
      stack: true,
    }),

    winston.format.printf(
      ({ level, message, timestamp, stack }) => {
        return stack
          ? `[${timestamp}] ${level.toUpperCase()}: ${stack}`
          : `[${timestamp}] ${level.toUpperCase()}: ${message}`;
      }
    )
  ),

  transports: [
    // All logs
    new winston.transports.File({
      filename: path.join(
        logDir,
        "combined.log"
      ),
    }),

    // Error logs only
    new winston.transports.File({
      filename: path.join(
        logDir,
        "error.log"
      ),
      level: "error",
    }),
  ],
});

// Console logging in development
if (
  process.env.NODE_ENV !==
  "production"
) {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    })
  );
}

module.exports = logger;