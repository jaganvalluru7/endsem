import React, { useState } from 'react';
import { loginUser } from '../utils/authStore';

function Login({ onLogin, onSwitchToSignup }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState('');

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setMsg('');
    const res = loginUser(form);
    if (!res.ok) return setMsg(res.message || 'Login failed');
    setMsg('Login success');
    onLogin?.(res.user);
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      {msg && <div style={{
        background: msg.includes('success') ? '#d4edda' : '#f8d7da',
        color: msg.includes('success') ? '#155724' : '#721c24',
        padding: 8, borderRadius: 6, marginBottom: 10
      }}>{msg}</div>}
      <input name="username" placeholder="Username" value={form.username} onChange={change} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} />
      <input type="submit" value="Login" />
      <div style={{ marginTop: 8 }}>
        New here?{' '}
        <button type="button" onClick={onSwitchToSignup} style={{ background: 'transparent', color: '#1565c0', border: 'none', cursor: 'pointer', padding: 0 }}>
          Create an account
        </button>
      </div>
    </form>
  );
}

export default Login;
