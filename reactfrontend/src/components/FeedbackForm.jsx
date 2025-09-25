import React, { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    courseName: "",
    instructorName: "",
    rating: "",
    comments: "",
    studentId: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      courseName: "",
      instructorName: "",
      rating: "",
      comments: "",
      studentId: "",
    });
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="courseName"
        placeholder="Course Name"
        value={formData.courseName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="instructorName"
        placeholder="Instructor Name"
        value={formData.instructorName}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="rating"
        placeholder="Rating (1-5)"
        min="1"
        max="5"
        value={formData.rating}
        onChange={handleChange}
        required
      />
      <textarea
        name="comments"
        placeholder="Your comments"
        value={formData.comments}
        onChange={handleChange}
      />
      <input
        type="number"
        name="studentId"
        placeholder="Student ID (optional)"
        value={formData.studentId}
        onChange={handleChange}
      />
      <button type="submit">Submit Feedback</button>
    </form>
  );
}

export default FeedbackForm;
