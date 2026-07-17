const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    taskTitle: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "completed",
        "failed",
      ],
      required: true,
    },

    totalSteps: {
      type: Number,
      default: 0,
    },

    completedSteps: {
      type: Number,
      default: 0,
    },

    executionTime: {
      type: Number, // seconds
      default: 0,
    },

    screenshots: [
      {
        type: String,
      },
    ],

    exports: [
      {
        type: String,
      },
    ],

    result: {
      type: Object,
      default: null,
    },

    error: {
      type: String,
      default: null,
    },

    executedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);


// Indexes
historySchema.index({ user: 1 });
historySchema.index({ task: 1 });
historySchema.index({ executedAt: -1 });

module.exports = mongoose.model(
  "History",
  historySchema
);