import { Spinner } from "react-bootstrap";

const Loader = ({
  text = "Loading...",
  fullScreen = false,
}) => {
  if (fullScreen) {
    return (
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{
          height: "100vh",
          width: "100%",
        }}
      >
        <Spinner
          animation="border"
          role="status"
        >
          <span className="visually-hidden">
            Loading...
          </span>
        </Spinner>

        <p className="mt-3 text-muted">
          {text}
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-5">
      <Spinner
        animation="border"
        role="status"
      >
        <span className="visually-hidden">
          Loading...
        </span>
      </Spinner>

      <p className="mt-3 text-muted">
        {text}
      </p>
    </div>
  );
};

export default Loader;