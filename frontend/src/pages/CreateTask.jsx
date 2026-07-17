import { useState } from "react";
import { useNavigate } from "react-router-dom";
import taskService from "../services/taskService";
import Navbar from "../components/Navbar";

const CreateTask = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      title: "",
      instructions: "",
      headless: true,
      executeNow: false,
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response =
        await taskService.createTask({
          title: formData.title,
          instructions:
            formData.instructions,
          headless:
            formData.headless,
        });

      const task =
        response.task;

      if (
        formData.executeNow &&
        task?._id
      ) {
        await taskService.executeTask(
          task._id
        );
      }

      setSuccess(
        formData.executeNow
          ? "Task created and execution started."
          : "Task created successfully."
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(
        err?.response?.data
          ?.message ||
          err?.message ||
          "Failed to create task"
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      instructions: "",
      headless: true,
      executeNow: false,
    });

    setError("");
    setSuccess("");
  };


  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-9">

            <div className="card shadow border-0">

              <div className="card-header bg-primary text-white py-3">
                <h3 className="mb-0">
                  Create Browser Automation Task
                </h3>
              </div>

              <div className="card-body p-4">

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

                  {/* Task Name */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Task Name
                    </label>

                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      placeholder="LinkedIn Job Scraper"
                      value={
                        formData.title
                      }
                      onChange={
                        handleChange
                      }
                    />
                  </div>

                  {/* Instructions */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Automation Instructions
                    </label>

                    <textarea
                      rows="10"
                      name="instructions"
                      className="form-control"
                      placeholder={`Example:

1. Open linkedin.com
2. Search AI Engineer jobs
3. Extract first 20 results
4. Save to CSV
5. Export results`}
                      value={
                        formData.instructions
                      }
                      onChange={
                        handleChange
                      }
                    />
                  </div>

                  {/* Options */}
                  <div className="card bg-light border-0 mb-4">

                    <div className="card-body">

                      <h5 className="mb-3">
                        Execution Options
                      </h5>

                      <div className="form-check mb-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="headless"
                          name="headless"
                          checked={
                            formData.headless
                          }
                          onChange={
                            handleChange
                          }
                        />

                        <label
                          className="form-check-label"
                          htmlFor="headless"
                        >
                          Run Browser in Headless Mode
                        </label>
                      </div>

                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="executeNow"
                          name="executeNow"
                          checked={
                            formData.executeNow
                          }
                          onChange={
                            handleChange
                          }
                        />

                        <label
                          className="form-check-label"
                          htmlFor="executeNow"
                        >
                          Execute Immediately After Creation
                        </label>
                      </div>

                    </div>

                  </div>

                  {/* Example Tasks */}
                  <div className="card border mb-4">

                    <div className="card-body">

                      <h5>
                        Example Tasks
                      </h5>

                      <ul className="mb-0">
                        <li>
                          LinkedIn Job Scraper
                        </li>
                        <li>
                          Amazon Product Extractor
                        </li>
                        <li>
                          Website Screenshot Generator
                        </li>
                        <li>
                          Google Search Automation
                        </li>
                        <li>
                          Contact Information Extractor
                        </li>
                      </ul>

                    </div>

                  </div>

                  {/* Buttons */}
                  <div className="d-flex gap-3">

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={
                        loading
                      }
                    >
                      {loading
                        ? "Processing..."
                        : formData.executeNow
                        ? "Create & Execute"
                        : "Create Task"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={
                        resetForm
                      }
                    >
                      Reset
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-dark"
                      onClick={() =>
                        navigate(
                          "/dashboard"
                        )
                      }
                    >
                      Cancel
                    </button>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default CreateTask;