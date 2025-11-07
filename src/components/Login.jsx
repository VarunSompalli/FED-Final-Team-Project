import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState({ username: "", password: "", role: "user" });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!user.username.trim()) {
      newErrors.username = "Username is required";
    }
    
    if (!user.password) {
      newErrors.password = "Password is required";
    } else if (user.role === "admin" && user.password !== "admin123") {
      newErrors.password = "Invalid admin password";
    } else if (user.role === "user" && user.password.length < 3) {
      newErrors.password = "Password must be at least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onLogin(user);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <span className="logo-icon">📚</span>
              <h1>EduVault</h1>
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to access educational resources</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                className={errors.username ? "error" : ""}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                className={errors.password ? "error" : ""}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
              
            </div>

            <div className="form-group">
              <label htmlFor="role">Login As</label>
              <select
                id="role"
                value={user.role}
                onChange={(e) => setUser({ ...user, role: e.target.value })}
              >
                <option value="user">👤 User</option>
                <option value="admin">👑 Admin</option>
              </select>
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>
          </form>

          <div className="login-footer">
            
          </div>
        </div>
        
        <div className="login-graphics">
          <div className="graphic-content">
            <h3>Unlock Knowledge</h3>
            <p>Access curated educational resources, share insights, and grow together with our community.</p>
            <div className="features">
              <div className="feature">
                <span className="icon">📚</span>
                <span>Extensive Library</span>
              </div>
              <div className="feature">
                <span className="icon">👥</span>
                <span>Community Driven</span>
              </div>
              <div className="feature">
                <span className="icon">🚀</span>
                <span>Easy Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}