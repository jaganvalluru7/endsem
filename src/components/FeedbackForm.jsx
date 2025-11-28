import React, { useState } from 'react';

function FeedbackForm({ addFeedback }) {
  const [form, setForm] = useState({ course: '', instructor: '', feedback: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.course || !form.instructor || !form.feedback) {
      setMessage("Please fill all fields.");
      return;
    }
    addFeedback(form);
    setForm({ course: '', instructor: '', feedback: '' });
    setMessage("Feedback submitted successfully!");
    setTimeout(() => setMessage(''), 1800); // Auto-hide message
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student: Provide Feedback</h2>
      {message && <div style={{
        padding: "8px",
        marginBottom: "10px",
        borderRadius: "5px",
        background: message.includes("success") ? "#d4edda" : "#f8d7da",
        color: message.includes("success") ? "#155724" : "#721c24"
      }}>{message}</div>}
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} required />
      <input name="instructor" placeholder="Instructor" value={form.instructor} onChange={handleChange} required />
      <textarea name="feedback" placeholder="Feedback" value={form.feedback} onChange={handleChange} required />
      <input type="submit" value="Submit Feedback" />
    </form>
  );
}

export default FeedbackForm;
