import React, { useState } from 'react';
import { signupUser } from '../utils/authStore';

function Signup({ onSwitchToLogin }) {
  const [form, setForm] = useState({ username: '', password: '', role: 'student' });
  const [msg, setMsg] = useState('');

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setMsg('');
    if (form.username.trim().length < 3) return setMsg('Username must be 3+ chars');
    if (form.password.length < 4) return setMsg('Password must be 4+ chars');

    const res = signupUser(form);
    if (!res.ok) return setMsg(res.message || 'Signup failed');
    setMsg('Signup success! You can login now.');
    setTimeout(() => onSwitchToLogin?.(), 800);
  };

  return (
    <form onSubmit={submit}>
      <h2>Signup</h2>
      {msg && <div style={{
        background: msg.includes('success') ? '#d4edda' : '#f8d7da',
        color: msg.includes('success') ? '#155724' : '#721c24',
        padding: 8, borderRadius: 6, marginBottom: 10
      }}>{msg}</div>}

      <input name="username" placeholder="Choose username" value={form.username} onChange={change} />
      <input name="password" type="password" placeholder="Choose password" value={form.password} onChange={change} />
      <select name="role" value={form.role} onChange={change}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>
      <input type="submit" value="Create Account" />

      <div style={{ marginTop: 8 }}>
        Already have an account?{' '}
        <button type="button" onClick={onSwitchToLogin} style={{ background: 'transparent', color: '#1565c0', border: 'none', cursor: 'pointer', padding: 0 }}>
          Login
        </button>
      </div>
    </form>
  );
}

export default Signup;
