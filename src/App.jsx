import React, { useState, useEffect } from 'react';
import FeedbackForm from './components/FeedbackForm';
import AdminPanel from './components/AdminPanel';
import Results from './components/Results';
import Login from './components/Login';
import Signup from './components/Signup';
import { currentUser, logoutUser } from './utils/authStore';
import './app.css';

function App() {
  const [role, setRole] = useState('student');
  const [user, setUser] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const savedUser = currentUser();
    if (savedUser) setUser(savedUser);
    const fb = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    setFeedbacks(fb);
  }, []);

  const addFeedback = (feedback) => {
    const next = [...feedbacks, feedback];
    setFeedbacks(next);
    localStorage.setItem('feedbacks', JSON.stringify(next));
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <div className="container">
      <h1>Student Feedback & Evaluation System</h1>

      {!user ? (
        <>
          {showSignup ? (
            <Signup onSwitchToLogin={() => setShowSignup(false)} />
          ) : (
            <Login onLogin={setUser} onSwitchToSignup={() => setShowSignup(true)} />
          )}
        </>
      ) : (
        <>
          <div style={{ marginBottom: 12 }}>
            Logged in as: <strong>{user.username}</strong> ({user.role})
            <button style={{ marginLeft: 10 }} onClick={logout}>Logout</button>
          </div>

          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          {role === 'admin' && user.role !== 'admin'
            ? <div style={{ color: '#c62828', marginTop: 10 }}>Access denied: Admins only</div>
            : role === 'admin'
              ? <AdminPanel feedbacks={feedbacks} />
              : (<>
                  <FeedbackForm addFeedback={addFeedback} />
                  <Results feedbacks={feedbacks} />
                </>)
          }
        </>
      )}
    </div>
  );
}

export default App;
