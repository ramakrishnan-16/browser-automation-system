import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaRobot,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-3">
            <div className="d-flex align-items-center mb-2">
              <FaRobot
                size={24}
                className="me-2"
              />
              <h5 className="mb-0">
                Browser Automation Agent
              </h5>
            </div>

            <p className="text-secondary small">
              Automate browser tasks using
              AI-powered workflows, task
              execution, screenshots, data
              extraction, and intelligent
              automation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">
              Quick Links
            </h6>

            <ul className="list-unstyled">
              <li>
                <a
                  href="/"
                  className="text-secondary text-decoration-none"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/dashboard"
                  className="text-secondary text-decoration-none"
                >
                  Dashboard
                </a>
              </li>

              <li>
                <a
                  href="/create-task"
                  className="text-secondary text-decoration-none"
                >
                  Create Task
                </a>
              </li>

              <li>
                <a
                  href="/history"
                  className="text-secondary text-decoration-none"
                >
                  History
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">
              Connect
            </h6>

            <div className="d-flex gap-3 mt-3">

              <a
                href="#"
                className="text-light"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="#"
                className="text-light"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="#"
                className="text-light"
              >
                <FaGlobe size={22} />
              </a>

            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <small className="text-secondary">
            © {year} Browser Automation Agent.
            All Rights Reserved.
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;