
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import "../App.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    if (!form.email.toLowerCase().endsWith(".edu")) {
      setErrorMessage("Please enter your college email address.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        studentId: form.studentId,
        password: form.password,
      });

      navigate("/login");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Registration failed. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create your account</h1>
        <p>
          Join FindIt and help reunite people with their belongings.
        </p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="College email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="studentId"
            placeholder="Student ID"
            value={form.studentId}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            required
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
            value={form.confirmPassword}
            onChange={handleChange}
            minLength={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Register;
