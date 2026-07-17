const axios = require("axios");

const AGENT_URL =
  process.env.AGENT_URL ||
  "http://127.0.0.1:8000/api";

class AgentService {
  async healthCheck() {
    try {
      const { data } = await axios.get(
        `${AGENT_URL}/health`
      );

      return data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail ||
        error.message
      );
    }
  }

  async parseTask(taskData) {
    try {
      const { data } = await axios.post(
        `${AGENT_URL}/parse`,
        taskData
      );

      return data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail ||
        error.message
      );
    }
  }

  async executeTask(taskData) {
    try {
      const { data } = await axios.post(
        `${AGENT_URL}/execute`,
        taskData
      );

      return data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail ||
        error.message
      );
    }
  }

  async executeSteps(taskData) {
    try {
      const { data } = await axios.post(
        `${AGENT_URL}/execute-steps`,
        taskData
      );

      return data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail ||
        error.message
      );
    }
  }
}

module.exports = new AgentService();