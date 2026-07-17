import {
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
  FaClock,
} from "react-icons/fa";

const ExecutionLogs = ({
  logs = [],
}) => {
  const getIcon = (status) => {
    switch (status) {
      case "success":
        return (
          <FaCheckCircle className="text-success" />
        );

      case "error":
        return (
          <FaTimesCircle className="text-danger" />
        );

      default:
        return (
          <FaInfoCircle className="text-primary" />
        );
    }
  };

  const getBadge = (status) => {
    switch (status) {
      case "success":
        return "success";

      case "error":
        return "danger";

      default:
        return "primary";
    }
  };

  if (!logs.length) {
    return (
      <div className="card shadow-sm border-0">
        <div className="card-body text-center py-5">
          <FaClock
            size={40}
            className="text-secondary mb-3"
          />

          <h5>No Logs Available</h5>

          <p className="text-muted">
            Task execution logs will appear
            here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white">
        <h5 className="mb-0">
          Execution Logs
        </h5>
      </div>

      <div className="card-body">
        <div className="timeline">

          {logs.map((log) => (
            <div
              key={log._id}
              className="d-flex mb-4"
            >
              <div className="me-3 mt-1">
                {getIcon(log.status)}
              </div>

              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <h6 className="mb-0">
                    {log.action}
                  </h6>

                  <span
                    className={`badge bg-${getBadge(
                      log.status
                    )}`}
                  >
                    {log.status}
                  </span>
                </div>

                <p className="text-muted mb-1">
                  {log.message}
                </p>

                <small className="text-secondary">
                  {new Date(
                    log.createdAt
                  ).toLocaleString()}
                </small>

                {log.data && (
                  <pre className="bg-light p-2 rounded mt-2 small">
                    {JSON.stringify(
                      log.data,
                      null,
                      2
                    )}
                  </pre>
                )}
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default ExecutionLogs;