import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPlay,
  FaTrash,
  FaEye,
  FaClock,
} from "react-icons/fa";

import taskService from "../services/taskService";

const TaskCard = ({
  task,
  onDelete,
  onRefresh,
}) => {
  const [executing, setExecuting] =
    useState(false);

  const getStatusBadge = (
    status
  ) => {
    switch (status) {
      case "completed":
        return "success";

      case "running":
        return "warning";

      case "failed":
        return "danger";

      default:
        return "secondary";
    }
  };

  const handleExecute =
    async () => {
      try {
        setExecuting(true);

        await taskService.executeTask(
          task._id
        );

        if (onRefresh) {
          onRefresh();
        }
      } catch (error) {
        console.error(error);
        alert(
          error.message ||
            "Failed to execute task"
        );
      } finally {
        setExecuting(false);
      }
    };

  const handleDelete = () => {
    if (
      window.confirm(
        "Delete this task?"
      )
    ) {
      onDelete(task._id);
    }
  };

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body">
        {/* Title */}
        <div className="d-flex justify-content-between align-items-start">
          <h5 className="fw-bold">
            {task.title}
          </h5>

          <span
            className={`badge bg-${getStatusBadge(
              task.status
            )}`}
          >
            {task.status}
          </span>
        </div>

        {/* Instructions */}
        <p className="text-muted mt-3">
          {task.instructions?.length >
          120
            ? `${task.instructions.substring(
                0,
                120
              )}...`
            : task.instructions}
        </p>

        {/* Date */}
        <div className="small text-secondary mb-3">
          <FaClock className="me-2" />

          {new Date(
            task.createdAt
          ).toLocaleString()}
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2 flex-wrap">

          <button
            className="btn btn-success btn-sm"
            onClick={handleExecute}
            disabled={
              executing ||
              task.status ===
                "running"
            }
          >
            <FaPlay className="me-1" />

            {executing
              ? "Executing..."
              : "Execute"}
          </button>

          <Link
            to={`/task/${task._id}`}
            className="btn btn-primary btn-sm"
          >
            <FaEye className="me-1" />
            Details
          </Link>

          <button
            className="btn btn-danger btn-sm"
            onClick={handleDelete}
          >
            <FaTrash className="me-1" />
            Delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default TaskCard;