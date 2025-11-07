import React from "react";

export default function Modal({ resource, onClose }) {
  if (!resource) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h3>{resource.title}</h3>
          <span className="resource-type">{resource.type}</span>
        </div>
        
        <div className="modal-content">
          <div className="resource-image">
            <img src={resource.image} alt={resource.title} />
          </div>
          
          <div className="resource-details">
            <p className="description">{resource.description}</p>
            
            <div className="resource-meta">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{resource.type}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status:</span>
                <span className="meta-value status-approved">Approved</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-primary">Download</button>
          <button className="btn-outline">Save for Later</button>
          <button className="btn-outline" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}