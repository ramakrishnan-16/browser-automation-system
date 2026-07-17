import API from "./api";

const taskService = {
  /**
   * Get All Tasks
   */
  getTasks: async () => {
    try {
      const response =
        await API.get("/tasks");

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to fetch tasks",
        }
      );
    }
  },

  /**
   * Get Single Task
   */
  getTaskById: async (id) => {
    try {
      const response =
        await API.get(
          `/tasks/${id}`
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to fetch task",
        }
      );
    }
  },

  /**
   * Create Task
   */
  createTask: async (
    taskData
  ) => {
    try {
      const response =
        await API.post(
          "/tasks",
          taskData
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to create task",
        }
      );
    }
  },

  /**
   * Execute Task
   */
  executeTask: async (id) => {
    try {
      const response =
        await API.post(
          `/tasks/${id}/execute`
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to execute task",
        }
      );
    }
  },

  /**
   * Delete Task
   */
  deleteTask: async (id) => {
    try {
      const response =
        await API.delete(
          `/tasks/${id}`
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to delete task",
        }
      );
    }
  },

  /**
   * Get Task History
   */
  getHistory: async () => {
    try {
      const response =
        await API.get(
          "/history"
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to fetch history",
        }
      );
    }
  },

  /**
   * Parse Instructions
   */
  parseTask: async (
    instructions
  ) => {
    try {
      const response =
        await API.post(
          "/tasks/parse",
          {
            instructions,
          }
        );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to parse task",
        }
      );
    }
  },

  /**
   * Agent Health Check
   */
  getAgentHealth:
    async () => {
      try {
        const response =
          await API.get(
            "/tasks/health"
          );

        return response.data;
      } catch (error) {
        throw (
          error.response?.data || {
            message:
              "Failed to check agent health",
          }
        );
      }
    },
};

export default taskService;