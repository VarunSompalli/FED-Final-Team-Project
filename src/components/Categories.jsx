import React from "react";

export default function Categories() {
  const categories = [
    {
      name: "Textbooks",
      icon: "📚",
      description: "Comprehensive educational books"
    },
    {
      name: "Research Papers",
      icon: "📄",
      description: "Academic research publications"
    },
    {
      name: "Study Guides",
      icon: "📖",
      description: "Exam preparation materials"
    },
    {
      name: "Lecture Notes",
      icon: "✏️",
      description: "Classroom notes and summaries"
    },
    {
      name: "Video Lectures",
      icon: "🎥",
      description: "Educational video content"
    },
    {
      name: "Practice Tests",
      icon: "📝",
      description: "Mock tests and quizzes"
    }
  ];

  return (
    <section id="categories" className="categories">
      <div className="container">
        <h2>📁 Categories</h2>
        <p className="section-subtitle">Explore our wide range of educational resources</p>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat.name}>
              <div className="category-icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}