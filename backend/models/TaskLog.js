const mongoose = require("mongoose");

const taskLogSchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    action: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "info",
        "success",
        "warning",
        "error",
      ],
      default: "info",
    },

    message: {
      type: String,
      required: true,
    },

    stepNumber: {
      type: Number,
      default: 0,
    },

    data: {
      type: Object,
      default: null,
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
taskLogSchema.index({ task: 1 });
taskLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model(
  "TaskLog",
  taskLogSchema
);