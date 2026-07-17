import { Link } from "react-router-dom";
import {
  FaRobot,
  FaBolt,
  FaGlobe,
  FaTasks,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                AI Powered Browser
                <span className="text-primary">
                  {" "}
                  Automation Agent
                </span>
              </h1>

              <p className="lead text-light mb-4">
                Automate repetitive browser
                tasks using AI. Open websites,
                click buttons, extract data,
                fill forms, take screenshots,
                and execute workflows
                automatically.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Link
                  to="/register"
                  className="btn btn-primary btn-lg"
                >
                  Get Started
                </Link>

                <Link
                  to="/login"
                  className="btn btn-outline-light btn-lg"
                >
                  Login
                </Link>
              </div>
            </div>

            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              <FaRobot
                size={250}
                className="text-primary"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5 bg-light">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="fw-bold">
              Powerful Features
            </h2>

            <p className="text-muted">
              Everything needed to automate
              browser workflows at scale.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <FaBolt
                    size={50}
                    className="text-primary mb-3"
                  />

                  <h5>
                    AI Task Execution
                  </h5>

                  <p className="text-muted">
                    Convert natural language
                    instructions into browser
                    automation workflows.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <FaGlobe
                    size={50}
                    className="text-success mb-3"
                  />

                  <h5>
                    Website Automation
                  </h5>

                  <p className="text-muted">
                    Open websites, click
                    elements, fill forms,
                    scroll pages and navigate
                    automatically.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <FaTasks
                    size={50}
                    className="text-warning mb-3"
                  />

                  <h5>
                    Task Management
                  </h5>

                  <p className="text-muted">
                    Create, manage and monitor
                    automation tasks from a
                    centralized dashboard.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5">
        <div className="container">

          <div className="row text-center">

            <div className="col-md-4 mb-4">
              <FaChartLine
                size={50}
                className="text-primary mb-3"
              />

              <h2>24/7</h2>

              <p className="text-muted">
                Automation Availability
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <FaTasks
                size={50}
                className="text-success mb-3"
              />

              <h2>Unlimited</h2>

              <p className="text-muted">
                Task Executions
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <FaShieldAlt
                size={50}
                className="text-warning mb-3"
              />

              <h2>Secure</h2>

              <p className="text-muted">
                Protected User Data
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">

          <h2 className="fw-bold mb-3">
            Ready to Automate Your Work?
          </h2>

          <p className="lead mb-4">
            Start building intelligent browser
            automation workflows today.
          </p>

          <Link
            to="/register"
            className="btn btn-light btn-lg"
          >
            Create Free Account
          </Link>

        </div>
      </section>
    </>
  );
};

export default Home;