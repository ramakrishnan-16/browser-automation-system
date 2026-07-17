const dotenv = require("dotenv");
const path = require("path");

// Load .env from project root
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

// Debug (remove later)
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("AGENT_URL:", process.env.AGENT_URL);

module.exports = {
  NODE_ENV: process.env.NODE_ENV || "development",

  PORT: process.env.PORT || 5000,

  MONGO_URI:
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/browser_automation_agent",

  JWT_SECRET:
    process.env.JWT_SECRET ||
    "super_secret_key",

  AGENT_URL:
    process.env.AGENT_URL ||
    "http://127.0.0.1:8000",
};