import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Auto-clear messages after 5 seconds
  useEffect(() => {
    if (errorMessage || successMessage) {
      const timer = setTimeout(() => {
        setErrorMessage("");
        setSuccessMessage("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage, successMessage]);

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const role = localStorage.getItem("role");
    if (token && role === "admin") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const validateForm = () => {
    if (!email.trim()) {
      setErrorMessage("Email is required.");
      return false;
    }
    if (!email.includes("@")) {
      setErrorMessage("Enter a valid email address.");
      return false;
    }
    if (!password.trim()) {
      setErrorMessage("Password is required.");
      return false;
    }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();

      if (data.error) {
        setErrorMessage(data.error);
      } else {
        const { token, role, user } = data;

        if (role !== "admin") {
          setErrorMessage("Access denied. Admins only.");
          return;
        }

        localStorage.setItem("authToken", token);
        localStorage.setItem("role", role);
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userName", user.name || user.email);

        setSuccessMessage("Login successful. Redirecting...");
        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (err) {
      console.error("Login failed:", err);
      setErrorMessage("Server error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <div> <Navbar />
    <div className="login-container">
      <div className="login-box">
        <header className="login-header">
          <h2 className="login-title">Admin Login</h2>
          <p className="login-subtitle">
            Sign in to manage the Elite Drive UAE dashboard
          </p>
        </header>

        <form onSubmit={handleSubmit} className="login-form">
          {errorMessage && <div className="login-error">{errorMessage}</div>}
          {successMessage && <div className="login-success">{successMessage}</div>}

          {/* Email */}
          <div className="login-input-group">
            <input
              type="email"
              className="login-input"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              autoComplete="email"
              aria-label="Email"
            />
            <i className="fa fa-user login-icon" />
          </div>

          {/* Password */}
          <div className="login-input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              autoComplete="current-password"
              aria-label="Password"
            />
            <i className="fa fa-lock login-icon" />
            <button
              type="button"
              className="password-toggle"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={isLoading}
            >
              <i className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
            </button>
          </div>

          {/* Forgot */}
          <div className="login-forgot">
            <a href="#forgot" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className={`login-button ${isLoading ? "loading" : ""}`}
            disabled={isLoading}
            aria-label="Login"
          >
            {isLoading ? "Signing In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Login;
