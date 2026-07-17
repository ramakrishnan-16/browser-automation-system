const agentService = require("./agentService");
const History = require("../models/History");

class ExecutorService {
  /**
   * Execute task using AI Agent
   */
  async execute(task) {
    try {
      // Mark task as running
      task.status = "running";
      task.startedAt = new Date();

      await task.save();

      // Execute through AI Agent
      const result = await agentService.executeTask({
        task_name: task.title,
        instructions: task.instructions,
        headless: task.headless || false,
      });

      // Update task on success
      task.result = result;
      task.completedAt = new Date();

      if (result.success) {
        task.status = "completed";
      } else {
        task.status = "failed";
        task.error =
          result.error || "Execution failed";
      }

      await task.save();

      // Save history
      await History.create({
        user: task.user,
        task: task._id,
        taskTitle: task.title,
        status: "completed",
        totalSteps: task.totalSteps || 0,
        completedSteps: task.completedSteps || 0,
        executionTime:
          (task.completedAt - task.startedAt) / 1000,
        screenshots: task.screenshots || [],
        exports: task.exports || [],
        result,
      });

      return {
        success: true,
        result,
      };
    } catch (error) {
      // Update task on failure
      task.status = "failed";
      task.error =
        error.message || "Task execution failed";

      task.completedAt = new Date();

      await task.save();

      // Save failed history
      await History.create({
        user: task.user,
        task: task._id,
        taskTitle: task.title,
        status: "failed",
        totalSteps: task.totalSteps || 0,
        completedSteps: task.completedSteps || 0,
        executionTime:
          task.startedAt && task.completedAt
            ? (task.completedAt - task.startedAt) / 1000
            : 0,
        error: error.message,
      });

      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Parse task instructions
   */
  async parse(instructions) {
    return await agentService.parseTask({
      task_name: "Parser",
      instructions,
    });
  }

  /**
   * Agent Health Check
   */
  async health() {
    return await agentService.healthCheck();
  }
}

module.exports = new ExecutorService();