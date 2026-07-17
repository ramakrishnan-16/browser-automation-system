import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <div className="container-fluid">

        {/* Brand */}
        <Link
          to="/dashboard"
          className="navbar-brand fw-bold"
        >
          Browser Automation Agent
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                to="/dashboard"
                className="nav-link"
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/create-task"
                className="nav-link"
              >
                Create Task
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/history"
                className="nav-link"
              >
                History
              </Link>
            </li>
          </ul>

          {/* User Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-outline-primary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              {user?.name || "User"}
            </button>

            <ul className="dropdown-menu dropdown-menu-end">

              <li>
                <Link
                  to="/profile"
                  className="dropdown-item"
                >
                  Profile
                </Link>
              </li>

              <li>
                <Link
                  to="/settings"
                  className="dropdown-item"
                >
                  Settings
                </Link>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <button
                  className="dropdown-item text-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>

            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;