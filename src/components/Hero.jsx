import React, { useState } from "react";

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onSearch(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Explore, Learn, and Share Knowledge</h2>
            <p>Access curated educational resources from experts worldwide. Join our community of learners and educators.</p>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Resources</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Categories</span>
              </div>
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Users</span>
              </div>
            </div>
          </div>
          
          <div className="search-section">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search textbooks, research papers, study guides..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button onClick={handleSearch} className="search-btn">
                🔍 Search
              </button>
            </div>
            <div className="search-tags">
              <span>Popular: </span>
              <button className="tag" onClick={() => setQuery("Mathematics")}>Mathematics</button>
              <button className="tag" onClick={() => setQuery("Physics")}>Physics</button>
              <button className="tag" onClick={() => setQuery("Computer Science")}>Computer Science</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}