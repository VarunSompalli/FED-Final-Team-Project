import React, { useState } from "react";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please select a rating!");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRating(0);
      setComment("");
    }, 3000);
  };

  if (submitted) {
    return (
      <section id="feedback" className="feedback">
        <div className="feedback-success">
          <div className="success-icon">✅</div>
          <h3>Thank You!</h3>
          <p>Your feedback has been submitted successfully.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="feedback" className="feedback">
      <div className="container">
        <h2>💬 Give Feedback</h2>
        <p className="section-subtitle">Help us improve your learning experience</p>
        
        <div className="feedback-form">
          <div className="rating-section">
            <label>How would you rate your experience?</label>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span 
                  key={star} 
                  onClick={() => setRating(star)} 
                  className={`star ${rating >= star ? "active" : ""}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-text">
              {rating === 0 ? "Select a rating" : `${rating} star${rating > 1 ? 's' : ''}`}
            </span>
          </div>

          <div className="comment-section">
            <label>Your comments (optional)</label>
            <textarea
              placeholder="What did you like? What can we improve?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows="4"
            />
          </div>

          <button className="btn-primary" onClick={handleSubmit}>
            Submit Feedback
          </button>
        </div>
      </div>
    </section>
  );
}