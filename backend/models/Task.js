const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    instructions: {
      type: String,
      required: true,
    },

    headless: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "running",
        "completed",
        "failed",
      ],
      default: "pending",
    },

    totalSteps: {
      type: Number,
      default: 0,
    },

    completedSteps: {
      type: Number,
      default: 0,
    },

    result: {
      type: Object,
      default: null,
    },

    error: {
      type: String,
      default: null,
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

    startedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Task",
  taskSchema
);