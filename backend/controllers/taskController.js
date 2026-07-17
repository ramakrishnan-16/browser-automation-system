const Task = require("../models/Task");
const TaskLog = require("../models/TaskLog");
const executorService = require("../services/executorService");


/**
 * Create New Task
 */
exports.createTask = async (req, res) => {
  try {
    const {
      title,
      instructions,
      headless,
    } = req.body;

    const task = await Task.create({
      user: req.user._id,
      title,
      instructions,
      headless,
    });

    await TaskLog.create({
      task: task._id,
      action: "task_created",
      status: "success",
      message: "Task created successfully",
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Execute Task
 */
exports.executeTask = async (req, res) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await TaskLog.create({
      task: task._id,
      action: "task_started",
      status: "info",
      message: "Task execution started",
    });

    const result =
      await executorService.execute(task);

    await TaskLog.create({
      task: task._id,
      action: "task_completed",
      status: result.success
        ? "success"
        : "error",
      message: result.success
        ? "Task completed successfully"
        : "Task execution failed",
      data: result,
    });

    return res.status(200).json({
      success: result.success,
      result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Get All User Tasks
 */
exports.getTasks = async (
  req,
  res
) => {
  try {
    const tasks = await Task.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Get Single Task
 */
exports.getTaskById = async (
  req,
  res
) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const logs =
      await TaskLog.find({
        task: task._id,
      }).sort({
        createdAt: 1,
      });

    res.json({
      success: true,
      task,
      logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Delete Task
 */
exports.deleteTask = async (
  req,
  res
) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await TaskLog.deleteMany({
      task: task._id,
    });

    await Task.findByIdAndDelete(
      task._id
    );

    res.json({
      success: true,
      message:
        "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};