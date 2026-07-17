const mongoose = require("mongoose");

/**
 * Generate Unique Task ID
 */
const generateTaskId = () => {
  return (
    "TASK-" +
    Date.now() +
    "-" +
    Math.floor(Math.random() * 10000)
  );
};

/**
 * Format Date
 */
const formatDate = (date) => {
  return new Date(date).toLocaleString(
    "en-IN",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }
  );
};

/**
 * Calculate Execution Time
 */
const calculateExecutionTime = (
  startTime,
  endTime
) => {
  if (!startTime || !endTime) {
    return 0;
  }

  return (
    (new Date(endTime) -
      new Date(startTime)) /
    1000
  );
};

/**
 * Sanitize File Name
 */
const sanitizeFileName = (
  fileName
) => {
  return fileName
    .replace(/[^a-zA-Z0-9.-]/g, "_")
    .toLowerCase();
};

/**
 * Validate MongoDB ObjectId
 */
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(
    id
  );
};

/**
 * Sleep Utility
 */
const sleep = (ms) => {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
};

/**
 * Generate Random String
 */
const generateRandomString = (
  length = 10
) => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let result = "";

  for (
    let i = 0;
    i < length;
    i++
  ) {
    result += chars.charAt(
      Math.floor(
        Math.random() *
          chars.length
      )
    );
  }

  return result;
};

/**
 * Success Response
 */
const successResponse = (
  data = null,
  message = "Success"
) => {
  return {
    success: true,
    message,
    data,
  };
};

/**
 * Error Response
 */
const errorResponse = (
  message = "Something went wrong"
) => {
  return {
    success: false,
    message,
  };
};

module.exports = {
  generateTaskId,
  formatDate,
  calculateExecutionTime,
  sanitizeFileName,
  isValidObjectId,
  sleep,
  generateRandomString,
  successResponse,
  errorResponse,
};