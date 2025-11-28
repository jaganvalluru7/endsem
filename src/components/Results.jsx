import React from 'react';

function Results({ feedbacks }) {
  return (
    <div>
      <h2>Aggregated Feedback Results</h2>
      {feedbacks.length === 0 ? (
        <div style={{color:'#888'}}>No feedbacks yet.</div>
      ) : (
        <ul>
          {feedbacks.map((fb, i) => (
            <li key={i}>
              <strong>{fb.course}</strong> by <em>{fb.instructor}</em>: {fb.feedback}
            </li>
          ))}
        </ul>
      )}
      <p style={{textAlign:"center", fontStyle:"italic", color:"#444"}}>
        (Results update instantly with every new submission)
      </p>
    </div>
  );
}

export default Results;
