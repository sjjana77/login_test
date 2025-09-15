import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css"; // for login icon

function App() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false,
    page: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <div
      id="login-page"
      className="d-flex justify-content-center align-items-center vh-100 bg-light w-100"
    >
      <div className="card p-4 shadow-lg" style={{ width: "350px" }}>
        {/* Login Icon */}
        <div className="text-center mb-3">
          <i className="bi bi-person-circle fs-1 text-primary" id="login-icon"></i>
        </div>

        <h3 className="text-center mb-3" id="login-title">Login</h3>

        <form onSubmit={handleSubmit} id="login-form">
          {/* Username */}
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Remember Me */}
          <div className="form-check mb-3">
            <input
              type="checkbox"
              id="remember"
              name="remember"
              className="form-check-input"
              checked={form.remember}
              onChange={handleChange}
            />
            <label htmlFor="remember" className="form-check-label">Remember Me</label>
          </div>

          {/* Go to Page Dropdown */}
          <div className="mb-3">
            <label htmlFor="go-to-page" className="form-label">Go to Page</label>
            <select
              id="go-to-page"
              name="page"
              className="form-select"
              value={form.page}
              onChange={handleChange}
              required
            >
              <option value="">Select Page</option>
              <option value="dashboard">Dashboard</option>
              <option value="profile">Profile</option>
              <option value="settings">Settings</option>
            </select>
          </div>

          {/* Submit Button */}
          <button type="submit" id="login-button" className="btn btn-primary w-100">
            Login
          </button>

          {/* Forgot Password */}
          <div className="mt-3 text-center">
            <a href="#" id="forgot-password" className="text-decoration-none">
              Forgot Password?
            </a>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-4 text-center">
          <small id="copyright">
            © 2025{" "}
            <a href="https://example.com" id="company-link" target="_blank" rel="noreferrer">
              MyCompany
            </a>
          </small>
        </div>
      </div>
    </div>
  );
}

export default App;
