import React, { useState } from "react";

export default function AdminPanel({ addResource, requests = [], approve, deny }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.type) {
      alert("Please fill in all fields!");
      return;
    }
    addResource(form);
    setForm({ title: "", description: "", type: "" });
  };

  return (
    <section className="admin">
      <div className="admin-header">
        <h2>👑 Admin Panel</h2>
        <p>Manage resources and approve user requests</p>
      </div>

      {/* Upload New Resource */}
      <div className="admin-section">
        <h3>Add New Resource</h3>
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Resource Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Type (e.g., Textbook, Research Paper)"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary">Add Resource</button>
        </form>
      </div>

      {/* Pending Requests */}
      <div className="admin-section">
        <h3>📥 Pending User Requests</h3>
        {requests.length > 0 ? (
          <div className="requests-grid">
            {requests.map((r) => (
              <div key={r.id} className="request-card">
                <div className="request-header">
                  <h4>{r.title}</h4>
                  <span className="request-type">{r.type}</span>
                </div>
                <p className="request-description">{r.description}</p>
                {r.requestedBy && (
                  <p className="requested-by">Requested by: {r.requestedBy}</p>
                )}
                <div className="request-actions">
                  <button className="btn-success" onClick={() => approve(r.id)}>
                    ✅ Approve
                  </button>
                  <button className="btn-danger" onClick={() => deny(r.id)}>
                    ❌ Deny
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-requests">
            <p>🎉 No pending requests. All caught up!</p>
          </div>
        )}
      </div>
    </section>
  );
}