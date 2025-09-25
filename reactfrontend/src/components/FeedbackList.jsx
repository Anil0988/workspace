import React from "react";

function FeedbackList({ feedbacks }) {
  return (
    <div className="feedback-list">
      <h2>Submitted Feedback</h2>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Instructor</th>
            <th>Rating</th>
            <th>Comments</th>
            <th>Student ID</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.length > 0 ? (
            feedbacks.map((fb) => (
              <tr key={fb.id}>
                <td>{fb.courseName}</td>
                <td>{fb.instructorName}</td>
                <td>{fb.rating}</td>
                <td>{fb.comments}</td>
                <td>{fb.studentId || "Anonymous"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No feedback submitted yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default FeedbackList;
