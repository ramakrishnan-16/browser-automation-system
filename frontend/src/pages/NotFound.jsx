import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        minHeight: "80vh",
      }}
    >
      <FaExclamationTriangle
        size={80}
        className="text-warning mb-4"
      />

      <h1
        className="fw-bold"
        style={{
          fontSize: "5rem",
        }}
      >
        404
      </h1>

      <h3 className="mb-3">
        Page Not Found
      </h3>

      <p
        className="text-muted mb-4"
        style={{
          maxWidth: "500px",
        }}
      >
        The page you are looking for
        does not exist or may have
        been moved.
      </p>

      <div className="d-flex gap-3">
        <Link
          to="/"
          className="btn btn-primary"
        >
          Go Home
        </Link>

        <Link
          to="/dashboard"
          className="btn btn-outline-secondary"
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;