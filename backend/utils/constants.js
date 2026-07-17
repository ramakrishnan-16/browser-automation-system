// ======================================
// USER ROLES
// ======================================

const USER_ROLES = {
  ADMIN: "admin",
  USER: "user",
};


// ======================================
// TASK STATUS
// ======================================

const TASK_STATUS = {
  PENDING: "pending",
  RUNNING: "running",
  COMPLETED: "completed",
  FAILED: "failed",
};


// ======================================
// TASK ACTIONS
// ======================================

const TASK_ACTIONS = {
  OPEN_PAGE: "open_page",
  CLICK: "click",
  TYPE_TEXT: "type_text",
  WAIT: "wait",
  SCREENSHOT: "screenshot",
  SCROLL: "scroll",
  EXTRACT: "extract",
};


// ======================================
// LOG STATUS
// ======================================

const LOG_STATUS = {
  INFO: "info",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
};


// ======================================
// SOCKET EVENTS
// ======================================

const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",

  TASK_CREATED: "task_created",
  TASK_STARTED: "task_started",
  TASK_RUNNING: "task_running",
  TASK_COMPLETED: "task_completed",
  TASK_FAILED: "task_failed",

  TASK_LOG: "task_log",
};


// ======================================
// API MESSAGES
// ======================================

const API_MESSAGES = {
  TASK_CREATED: "Task created successfully",
  TASK_UPDATED: "Task updated successfully",
  TASK_DELETED: "Task deleted successfully",
  TASK_NOT_FOUND: "Task not found",

  USER_CREATED: "User registered successfully",
  LOGIN_SUCCESS: "Login successful",
  INVALID_CREDENTIALS: "Invalid credentials",

  SERVER_ERROR: "Internal server error",
};


// ======================================
// FILE TYPES
// ======================================

const FILE_TYPES = {
  PDF: "application/pdf",

  CSV: "text/csv",

  XLS: "application/vnd.ms-excel",

  XLSX:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

  PNG: "image/png",

  JPG: "image/jpeg",

  JPEG: "image/jpg",
};


// ======================================
// EXPORT TYPES
// ======================================

const EXPORT_TYPES = {
  CSV: "csv",
  EXCEL: "excel",
};


// ======================================
// DEFAULT CONFIG
// ======================================

const DEFAULTS = {
  PORT: 5000,

  AGENT_URL:
    "http://127.0.0.1:8000/api",

  MAX_UPLOAD_SIZE:
    20 * 1024 * 1024,
};


// ======================================
// EXPORTS
// ======================================

module.exports = {
  USER_ROLES,
  TASK_STATUS,
  TASK_ACTIONS,
  LOG_STATUS,
  SOCKET_EVENTS,
  API_MESSAGES,
  FILE_TYPES,
  EXPORT_TYPES,
  DEFAULTS,
};