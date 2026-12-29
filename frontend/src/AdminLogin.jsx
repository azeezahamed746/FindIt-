
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo admin credentials
    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin@123";
    if (
      email.trim().toLowerCase() === adminEmail &&
      password === adminPassword
    ) {
      const adminUser = {
        name: "FindIt Admin",
        email: adminEmail,
        role: "admin",
      };
      localStorage.setItem(
        "finditCurrentUser",
        JSON.stringify(adminUser)
      );
      alert("Admin login successful!");
      navigate("/admin");
    } else {
      alert("Invalid admin email or password!");
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Admin Login</h1>
        <p>Sign in to manage FindIt reports and claims.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login as Admin</button>
        </form>

        <p>
          <Link to="/">Back to Home</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
