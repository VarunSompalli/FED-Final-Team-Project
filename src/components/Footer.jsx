import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>EduVault</h3>
            <p>Learn, Share, Grow together</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Explore</h4>
              <a href="#categories">Categories</a>
              <a href="#resources">Resources</a>
              <a href="#feedback">Feedback</a>
            </div>
            
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">FAQ</a>
            </div>
            
            <div className="footer-section">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Copyright</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 EduVault. All rights reserved.</p>
          <p>Made with ❤️ for the education community</p>
        </div>
      </div>
    </footer>
  );
}