const USERS_KEY = 'fe_users';
const SESSION_KEY = 'fe_session';

export function loadUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signupUser({ username, password, role = 'student' }) {
  const users = loadUsers();
  if (users.find(u => u.username === username)) {
    return { ok: false, message: 'User already exists' };
  }
  users.push({ username, password, role });
  saveUsers(users);
  return { ok: true };
}

export function loginUser({ username, password }) {
  const users = loadUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return { ok: false, message: 'Invalid credentials' };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, role: user.role }));
  return { ok: true, user: { username: user.username, role: user.role } };
}

export function currentUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
