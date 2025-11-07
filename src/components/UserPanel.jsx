import React, { useState } from "react";

export default function UserPanel({ sendRequest, user }) {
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
    sendRequest(form);
    setForm({ title: "", description: "", type: "" });
  };

  return (
    <section className="user-panel">
      <div className="container">
        <div className="user-panel-header">
          <h2>👤 User Panel</h2>
          <p>Request new resources and manage your learning journey</p>
        </div>

        <div className="user-welcome">
          <h3>Welcome, {user?.username}!</h3>
          <p>Found something missing? Request new educational resources below.</p>
        </div>

        <div className="request-form-section">
          <h3>📥 Request a New Resource</h3>
          <form onSubmit={handleSubmit} className="request-form">
            <div className="form-group">
              <label>Resource Title</label>
              <input
                type="text"
                placeholder="Enter the title of the resource"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            
            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Describe the resource and why it would be valuable"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="4"
              />
            </div>
            
            <div className="form-group">
              <label>Resource Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="">Select a type</option>
                <option value="Textbook">Textbook</option>
                <option value="Research Paper">Research Paper</option>
                <option value="Study Guide">Study Guide</option>
                <option value="Lecture Notes">Lecture Notes</option>
                <option value="Video Lecture">Video Lecture</option>
                <option value="Practice Test">Practice Test</option>
              </select>
            </div>

            <button type="submit" className="btn-primary">
              Submit Request
            </button>
          </form>
        </div>

        <div className="user-guide">
          <h4>💡 How it works:</h4>
          <ul>
            <li>Submit your resource request</li>
            <li>Our admin team will review it</li>
            <li>You'll be notified when it's approved</li>
            <li>Access the resource in the main library</li>
          </ul>
        </div>
      </div>
    </section>
  );
}