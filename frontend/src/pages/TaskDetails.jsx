import { useEffect, useState } from "react";
import {
  useParams,
  useNavigate,
} from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ExecutionLogs from "../components/ExecutionLogs";
import taskService from "../services/taskService";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] =
    useState(null);

  const [logs, setLogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [executing, setExecuting] =
    useState(false);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);

      const response =
        await taskService.getTaskById(
          id
        );

      setTask(response.task);

      setLogs(
        response.logs || []
      );
    } catch (error) {
      console.error(error);
      alert(
        "Failed to load task details"
      );
    } finally {
      setLoading(false);
    }
  };

  const executeTask = async () => {
    try {
      setExecuting(true);

      await taskService.executeTask(
        id
      );

      alert(
        "Task execution started"
      );

      fetchTask();
    } catch (error) {
      console.error(error);

      alert(
        "Failed to execute task"
      );
    } finally {
      setExecuting(false);
    }
  };

  const deleteTask = async () => {
    const confirmDelete =
      window.confirm(
        "Delete this task?"
      );

    if (!confirmDelete) return;

    try {
      await taskService.deleteTask(
        id
      );

      alert(
        "Task deleted successfully"
      );

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      alert(
        "Failed to delete task"
      );
    }
  };

  const getBadgeClass = (
    status
  ) => {
    switch (status) {
      case "completed":
        return "bg-success";

      case "running":
        return "bg-warning text-dark";

      case "failed":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!task) {
    return (
      <>
        <Navbar />

        <div className="container py-5">
          <div className="alert alert-danger">
            Task not found
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>
            <h2 className="fw-bold">
              {task.title}
            </h2>

            <span
              className={`badge ${getBadgeClass(
                task.status
              )}`}
            >
              {task.status}
            </span>
          </div>

          <div className="d-flex gap-2">

            <button
              className="btn btn-primary"
              onClick={executeTask}
              disabled={executing}
            >
              {executing
                ? "Running..."
                : "Run Again"}
            </button>

            <button
              className="btn btn-danger"
              onClick={deleteTask}
            >
              Delete
            </button>

          </div>

        </div>

        {/* Task Info */}
        <div className="card shadow-sm border-0 mb-4">

          <div className="card-header bg-white">
            <h5 className="mb-0">
              Task Information
            </h5>
          </div>

          <div className="card-body">

            <div className="row">

              <div className="col-md-6 mb-3">
                <strong>
                  Task Name:
                </strong>

                <p>
                  {task.title}
                </p>
              </div>

              <div className="col-md-6 mb-3">
                <strong>
                  Headless Mode:
                </strong>

                <p>
                  {task.headless
                    ? "Enabled"
                    : "Disabled"}
                </p>
              </div>

              <div className="col-md-6 mb-3">
                <strong>
                  Created At:
                </strong>

                <p>
                  {new Date(
                    task.createdAt
                  ).toLocaleString()}
                </p>
              </div>

              <div className="col-md-6 mb-3">
                <strong>
                  Last Updated:
                </strong>

                <p>
                  {new Date(
                    task.updatedAt
                  ).toLocaleString()}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Instructions */}
        <div className="card shadow-sm border-0 mb-4">

          <div className="card-header bg-white">
            <h5 className="mb-0">
              Instructions
            </h5>
          </div>

          <div className="card-body">

            <pre
              className="mb-0"
              style={{
                whiteSpace:
                  "pre-wrap",
              }}
            >
              {
                task.instructions
              }
            </pre>

          </div>

        </div>

        {/* Result */}
        <div className="card shadow-sm border-0 mb-4">

          <div className="card-header bg-white">
            <h5 className="mb-0">
              Execution Result
            </h5>
          </div>

          <div className="card-body">

            {task.result ? (
              <pre
                style={{
                  whiteSpace:
                    "pre-wrap",
                }}
              >
                {JSON.stringify(
                  task.result,
                  null,
                  2
                )}
              </pre>
            ) : (
              <p className="text-muted">
                No execution result
                available.
              </p>
            )}

          </div>

        </div>

        {/* Logs */}
        <div className="card shadow-sm border-0">

          <div className="card-header bg-white">
            <h5 className="mb-0">
              Execution Logs
            </h5>
          </div>

          <div className="card-body">

            <ExecutionLogs
              logs={logs}
            />

          </div>

        </div>

      </div>
    </>
  );
};

export default TaskDetails;