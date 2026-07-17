import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import taskService from "../services/taskService";

const History = () => {
  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);

      const response =
        await taskService.getHistory();

      console.log(
        "HISTORY RESPONSE:",
        response
      );

      console.log(
        "HISTORY ITEMS:",
        response.history
      );

      setHistory(
        response.history || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (
    historyId
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this history record?"
      );

    if (!confirmDelete) return;

    try {
      await taskService.deleteTask(
        historyId
      );

      fetchHistory();
    } catch (error) {
      console.error(error);

      alert(
        "Failed to delete history"
      );
    }
  };

  const getStatusBadge = (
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

  return (
    <>
      <Navbar />

      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">
              Task History
            </h2>

            <p className="text-muted">
              View all browser automation executions.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={fetchHistory}
          >
            Refresh
          </button>
        </div>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white">
            <h5 className="mb-0">
              Execution History
            </h5>
          </div>

          <div className="card-body">
            {history.length === 0 ? (
              <div className="text-center py-5">
                <h5>
                  No History Found
                </h5>

                <p className="text-muted">
                  Execute tasks to see
                  history here.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Status</th>
                      <th>Created</th>
                      <th>Updated</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map(
                      (item) => {
                        console.log(
                          "History Item:",
                          item
                        );

                        return (
                          <tr
                            key={
                              item._id
                            }
                          >
                            <td>
                              {
                                item.task
                                  ?.title
                              }
                            </td>

                            <td>
                              <span
                                className={`badge ${getStatusBadge(
                                  item.task
                                    ?.status
                                )}`}
                              >
                                {
                                  item.task
                                    ?.status
                                }
                              </span>
                            </td>

                            <td>
                              {new Date(
                                item.createdAt
                              ).toLocaleString()}
                            </td>

                            <td>
                              {new Date(
                                item.updatedAt
                              ).toLocaleString()}
                            </td>

                            <td>
                              <div className="d-flex gap-2">

                                <Link
                                  to={`/task/${item.task?._id}`}
                                  className="btn btn-sm btn-outline-primary"
                                >
                                  View
                                </Link>

                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() =>
                                    deleteTask(
                                      item._id
                                    )
                                  }
                                >
                                  Delete
                                </button>

                              </div>
                            </td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>

                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default History;