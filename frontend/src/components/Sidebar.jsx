import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaPlusCircle,
  FaHistory,
  FaUser,
  FaSignOutAlt,
  FaRobot,
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path;

  return (
    <div
      className="bg-dark text-white d-flex flex-column"
      style={{
        width: "260px",
        minHeight: "100vh",
      }}
    >
      {/* Logo */}
      <div className="text-center py-4 border-bottom">
        <FaRobot size={40} />
        <h4 className="mt-2 fw-bold">
          Browser Agent
        </h4>
      </div>

      {/* User Info */}
      <div className="p-3 border-bottom">
        <h6 className="mb-1">
          {user?.name || "User"}
        </h6>

        <small className="text-secondary">
          {user?.email}
        </small>
      </div>

      {/* Navigation */}
      <div className="flex-grow-1 p-3">
        <ul className="nav flex-column">

          <li className="nav-item mb-2">
            <Link
              to="/dashboard"
              className={`nav-link text-white rounded ${
                isActive("/dashboard")
                  ? "bg-primary"
                  : ""
              }`}
            >
              <FaTachometerAlt className="me-2" />
              Dashboard
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/create-task"
              className={`nav-link text-white rounded ${
                isActive("/create-task")
                  ? "bg-primary"
                  : ""
              }`}
            >
              <FaPlusCircle className="me-2" />
              Create Task
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/history"
              className={`nav-link text-white rounded ${
                isActive("/history")
                  ? "bg-primary"
                  : ""
              }`}
            >
              <FaHistory className="me-2" />
              History
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/profile"
              className={`nav-link text-white rounded ${
                isActive("/profile")
                  ? "bg-primary"
                  : ""
              }`}
            >
              <FaUser className="me-2" />
              Profile
            </Link>
          </li>

        </ul>
      </div>

      {/* Logout */}
      <div className="p-3 border-top">
        <button
          onClick={handleLogout}
          className="btn btn-danger w-100"
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;