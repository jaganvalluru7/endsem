import React, { useState } from 'react';

function AdminPanel({ feedbacks }) {
  const [forms, setForms] = useState([]);
  const [showAnalysis, setShowAnalysis] = useState(false);

  function createForm() {
    setForms([...forms, `Feedback Form ${forms.length + 1}`]);
  }

  function analyzeFeedback() {
    setShowAnalysis(!showAnalysis);
  }

  // Sample analysis: Count, top instructor
  const total = feedbacks.length;
  const popularInstructor =
    feedbacks.length > 0
      ? feedbacks.reduce((acc, fb) => {
          acc[fb.instructor] = (acc[fb.instructor] || 0) + 1;
          return acc;
        }, {})
      : {};
  const maxInstructor = Object.keys(popularInstructor).sort(
    (a, b) => popularInstructor[b] - popularInstructor[a]
  )[0];

  return (
    <div>
      <h2>Admin: Create Feedback Forms</h2>
      <button onClick={createForm}>Create New Form</button>
      <ul>
        {forms.map((form, i) => <li key={i}>{form}</li>)}
      </ul>

      <hr />
      <h2>Admin: Analyze Feedback Data</h2>
      <button onClick={analyzeFeedback}>
        {showAnalysis ? 'Hide Analysis' : 'Show Analysis'}
      </button>
      {showAnalysis && (
        <div>
          <p><strong>Total feedbacks:</strong> {total}</p>
          {maxInstructor && <p><strong>Most popular instructor:</strong> {maxInstructor}</p>}
          <ul>
            {feedbacks.map((f, i) => (
              <li key={i}>{f.course} - {f.instructor}: {f.feedback}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
export default AdminPanel;
