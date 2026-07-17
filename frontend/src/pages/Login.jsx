import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.email ||
      !formData.password
    ) {
      return setError(
        "All fields are required"
      );
    }

    try {
      setLoading(true);

      await login(formData);

      setSuccess(
        "Login successful"
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 500);
        } catch (err) {
            console.log("FULL ERROR:", err);
            console.log("RESPONSE:", err.response);

            setError(
              err?.response?.data?.message ||
              err?.message ||
              "Login failed"
            );
          }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">

        {/* Left Section */}
        <div
          className="col-lg-6 d-none d-lg-flex flex-column justify-content-center text-white p-5"
          style={{
            background:
              "linear-gradient(135deg,#0f172a,#1e293b,#312e81)",
          }}
        >
          <div
            className="mx-auto"
            style={{
              maxWidth: "500px",
            }}
          >
            <h1
              className="fw-bold mb-4"
              style={{
                fontSize: "4rem",
              }}
            >
              Browser
              <br />
              Automation
              <br />
              Agent
            </h1>

            <p className="fs-5 text-light mb-5">
              Sign in and continue
              automating browser
              tasks, extracting data,
              and managing workflows.
            </p>

            <div className="d-flex flex-column gap-4">

              <div className="d-flex align-items-center">
                <div className="bg-white text-primary rounded-circle p-2 me-3">
                  ✓
                </div>

                <span className="fs-5">
                  Browser Automation
                </span>
              </div>

              <div className="d-flex align-items-center">
                <div className="bg-white text-primary rounded-circle p-2 me-3">
                  ✓
                </div>

                <span className="fs-5">
                  Data Extraction
                </span>
              </div>

              <div className="d-flex align-items-center">
                <div className="bg-white text-primary rounded-circle p-2 me-3">
                  ✓
                </div>

                <span className="fs-5">
                  Chrome Automation
                </span>
              </div>

              <div className="d-flex align-items-center">
                <div className="bg-white text-primary rounded-circle p-2 me-3">
                  ✓
                </div>

                <span className="fs-5">
                  Task Scheduling
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light">

          <div
            className="card shadow border-0"
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "20px",
            }}
          >
            <div className="card-body p-4 p-md-5">

              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  Welcome Back
                </h2>

                <p className="text-muted">
                  Login to your account
                </p>
              </div>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

              <form
                onSubmit={
                  handleSubmit
                }
              >

                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={
                      formData.email
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={
                      formData.password
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="showPassword"
                    checked={
                      showPassword
                    }
                    onChange={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  />

                  <label
                    className="form-check-label"
                    htmlFor="showPassword"
                  >
                    Show Password
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2"
                  disabled={
                    loading
                  }
                >
                  {loading
                    ? "Signing In..."
                    : "Login"}
                </button>

              </form>

              <div className="text-center mt-4">
                <span className="text-muted">
                  Don't have an
                  account?
                </span>{" "}
                <Link
                  to="/register"
                  className="fw-semibold text-decoration-none"
                >
                  Register
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;