import React from "react";

export default function ResourceGrid({ resources, onSelect }) {
  return (
    <section id="resources" className="resources">
      <div className="container">
        <h2>📚 Featured Resources</h2>
        <p className="section-subtitle">Discover our most popular educational materials</p>
        
        {resources.length === 0 ? (
          <div className="no-resources">
            <p>🔍 No resources found. Try a different search term.</p>
          </div>
        ) : (
          <div className="resources-grid">
            {resources.map((resource) => (
              <div className="resource-card" key={resource.id}>
                <div 
                  className="resource-image"
                  style={{ backgroundImage: `url(${resource.image})` }}
                >
                  <div className="resource-type-badge">{resource.type}</div>
                </div>
                
                <div className="resource-content">
                  <h3>{resource.title}</h3>
                  <p className="resource-description">{resource.description}</p>
                  
                  <div className="resource-actions">
                    <button 
                      className="btn-primary"
                      onClick={() => onSelect(resource)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}