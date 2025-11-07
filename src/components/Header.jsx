import React from "react";

export default function Header({ role, user, activeSection, setActiveSection, toggleAdmin, toggleUser }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="header-brand">
            <div className="logo">
              <span className="logo-icon">📚</span>
              <h1>EduVault</h1>
            </div>
            {user && (
              <span className="user-badge">
                👤 {user.username} ({role})
              </span>
            )}
          </div>
          
          <nav className="header-nav">
            <button 
              className={`nav-btn ${activeSection === "home" ? "active" : ""}`}
              onClick={() => setActiveSection("home")}
            >
              🏠 Home
            </button>
            
            {role === "user" && (
              <button 
                className={`nav-btn ${activeSection === "user" ? "active" : ""}`}
                onClick={toggleUser}
              >
                👤 User Panel
              </button>
            )}
            
            {role === "admin" && (
              <button 
                className={`nav-btn ${activeSection === "admin" ? "active" : ""}`}
                onClick={toggleAdmin}
              >
                👑 Admin Panel
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}