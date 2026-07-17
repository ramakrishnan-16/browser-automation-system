import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import taskService from "../services/taskService";
import Loader from "../components/Loader";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    ) || {};

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);

      const response =
        await taskService.getTasks();

      setTasks(
        response.tasks || []
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const executeTask = async (
    taskId
  ) => {
    try {
      await taskService.executeTask(
        taskId
      );

      alert(
        "Task execution started"
      );

      loadTasks();
    } catch (error) {
      console.error(error);

      alert(
        "Failed to execute task"
      );
    }
  };

  const totalTasks =
    tasks.length;

  const runningTasks =
    tasks.filter(
      (task) =>
        task.status === "running"
    ).length;

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "completed"
    ).length;

  const failedTasks =
    tasks.filter(
      (task) =>
        task.status === "failed"
    ).length;

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="container-fluid py-4 px-4">

        {/* Hero */}
        <div
          className="p-5 rounded-4 text-white mb-4"
          style={{
            background:
              "linear-gradient(135deg,#4f46e5,#7c3aed)",
          }}
        >
          <div className="row align-items-center">

            <div className="col-lg-8">
              <h1 className="fw-bold">
                Welcome Back,
                {" "}
                {user.name || "User"} 👋
              </h1>

              <p className="fs-5 opacity-75">
                Manage browser
                automation tasks,
                monitor executions,
                and analyze results.
              </p>

              <Link
                to="/create-task"
                className="btn btn-light btn-lg mt-3"
              >
                + Create Task
              </Link>
            </div>

            <div className="col-lg-4 text-center">
              <h1
                className="display-1 fw-bold"
                style={{
                  opacity: 0.15,
                }}
              >
                🤖
              </h1>
            </div>

          </div>
        </div>

        {/* Stats */}
        <div className="row g-4 mb-4">

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">
                  Total Tasks
                </h6>

                <h2 className="fw-bold">
                  {totalTasks}
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">
                  Running
                </h6>

                <h2 className="fw-bold text-warning">
                  {runningTasks}
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">
                  Completed
                </h6>

                <h2 className="fw-bold text-success">
                  {completedTasks}
                </h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">
                  Failed
                </h6>

                <h2 className="fw-bold text-danger">
                  {failedTasks}
                </h2>
              </div>
            </div>
          </div>

        </div>

        {/* Recent Tasks */}
        <div className="card shadow-sm border-0">

          <div className="card-header bg-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0">
              Recent Tasks
            </h5>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={
                loadTasks
              }
            >
              Refresh
            </button>
          </div>

          <div className="card-body">

            {tasks.length === 0 ? (
              <div className="text-center py-5">
                <h5>
                  No Tasks Found
                </h5>

                <p className="text-muted">
                  Create your first
                  automation task.
                </p>

                <Link
                  to="/create-task"
                  className="btn btn-primary"
                >
                  Create Task
                </Link>
              </div>
            ) : (
              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead>
                    <tr>
                      <th>
                        Task Name
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Created
                      </th>
                      <th>
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {tasks.map(
                      (task) => (
                        <tr
                          key={
                            task._id
                          }
                        >
                          <td>
                            {
                              task.title
                            }
                          </td>

                          <td>
                            <span
                              className={`badge ${
                                task.status ===
                                "completed"
                                  ? "bg-success"
                                  : task.status ===
                                    "running"
                                  ? "bg-warning text-dark"
                                  : task.status ===
                                    "failed"
                                  ? "bg-danger"
                                  : "bg-secondary"
                              }`}
                            >
                              {
                                task.status
                              }
                            </span>
                          </td>

                          <td>
                            {new Date(
                              task.createdAt
                            ).toLocaleString()}
                          </td>

                          <td>

                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-sm btn-primary"
                                onClick={() =>
                                  executeTask(
                                    task._id
                                  )
                                }
                              >
                                Run
                              </button>

                              <Link
                                to={`/task/${task._id}`}
                                className="btn btn-sm btn-outline-dark"
                              >
                                View
                              </Link>

                            </div>

                          </td>
                        </tr>
                      )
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

export default Dashboard;