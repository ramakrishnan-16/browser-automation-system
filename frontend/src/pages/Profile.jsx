import { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaSignOutAlt,
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";
import taskService from "../services/taskService";

import Loader from "../components/Loader";

const Profile = () => {
  const { user, logout } = useAuth();

  const [stats, setStats] =
    useState({
      total: 0,
      completed: 0,
      running: 0,
      failed: 0,
    });

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data =
        await taskService.getTasks();

      const tasks = data.tasks || [];

      setStats({
        total: tasks.length,

        completed: tasks.filter(
          (task) =>
            task.status ===
            "completed"
        ).length,

        running: tasks.filter(
          (task) =>
            task.status ===
            "running"
        ).length,

        failed: tasks.filter(
          (task) =>
            task.status ===
            "failed"
        ).length,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href =
      "/login";
  };

  if (loading) {
    return (
      <Loader text="Loading profile..." />
    );
  }

  return (
    <div className="container-fluid">

      <h2 className="mb-4">
        My Profile
      </h2>

      <div className="row">

        {/* User Info */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">

              <div
                className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{
                  width: "90px",
                  height: "90px",
                  fontSize: "2rem",
                }}
              >
                <FaUser />
              </div>

              <h4>
                {user?.name ||
                  "User"}
              </h4>

              <p className="text-muted">
                {user?.email}
              </p>

              <button
                className="btn btn-danger mt-3"
                onClick={
                  handleLogout
                }
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </button>

            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white">
              <h5 className="mb-0">
                Account Information
              </h5>
            </div>

            <div className="card-body">

              <div className="mb-3">
                <strong>
                  <FaUser className="me-2" />
                  Name
                </strong>

                <p className="text-muted">
                  {user?.name}
                </p>
              </div>

              <div>
                <strong>
                  <FaEnvelope className="me-2" />
                  Email
                </strong>

                <p className="text-muted">
                  {user?.email}
                </p>
              </div>

            </div>
          </div>

          {/* Statistics */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white">
              <h5 className="mb-0">
                Task Statistics
              </h5>
            </div>

            <div className="card-body">

              <div className="row text-center">

                <div className="col-md-3 mb-3">
                  <div className="border rounded p-3">
                    <FaTasks
                      size={30}
                      className="mb-2 text-primary"
                    />

                    <h4>
                      {stats.total}
                    </h4>

                    <small>
                      Total Tasks
                    </small>
                  </div>
                </div>

                <div className="col-md-3 mb-3">
                  <div className="border rounded p-3">
                    <FaCheckCircle
                      size={30}
                      className="mb-2 text-success"
                    />

                    <h4>
                      {
                        stats.completed
                      }
                    </h4>

                    <small>
                      Completed
                    </small>
                  </div>
                </div>

                <div className="col-md-3 mb-3">
                  <div className="border rounded p-3">
                    <FaClock
                      size={30}
                      className="mb-2 text-warning"
                    />

                    <h4>
                      {stats.running}
                    </h4>

                    <small>
                      Running
                    </small>
                  </div>
                </div>

                <div className="col-md-3 mb-3">
                  <div className="border rounded p-3">
                    <FaClock
                      size={30}
                      className="mb-2 text-danger"
                    />

                    <h4>
                      {stats.failed}
                    </h4>

                    <small>
                      Failed
                    </small>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;