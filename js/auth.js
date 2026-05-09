// Demo credentials (in a real system these would be server-side)
const USERS = [
  { email: 'admin@appointease.com', password: 'Admin@123', name: 'Admin User', role: 'admin' },
  { email: 'user@example.com',      password: 'User@123',  name: 'Juan Dela Cruz', role: 'user' },
];

const SESSION_KEY = 'appointease_user';

// ── Helpers ──────────────────────────────────────────────────────────────────

function saveSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, role: user.role }));
}

function getSession() {
  const raw = sessionStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function showAlert(id, type, message) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert ${type} visible`;
  el.textContent = message;
}

function hideAlert(id) {
  const el = document.getElementById(id);
  if (el) el.className = 'alert';
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('error-input');
  if (error) { error.textContent = message; error.classList.add('visible'); }
}

function clearFieldError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.remove('error-input');
  if (error) error.classList.remove('visible');
}

// ── Validation ────────────────────────────────────────────────────────────────

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateLoginForm(email, password) {
  let valid = true;

  clearFieldError('email', 'email-error');
  clearFieldError('password', 'password-error');
  hideAlert('login-alert');

  if (!email.trim()) {
    setFieldError('email', 'email-error', 'Email is required.');
    valid = false;
  } else if (!isValidEmail(email)) {
    setFieldError('email', 'email-error', 'Please enter a valid email address.');
    valid = false;
  }

  if (!password) {
    setFieldError('password', 'password-error', 'Password is required.');
    valid = false;
  } else if (password.length < 6) {
    setFieldError('password', 'password-error', 'Password must be at least 6 characters.');
    valid = false;
  }

  return valid;
}

// ── Login Handler ─────────────────────────────────────────────────────────────

function handleLogin(event) {
  event.preventDefault();

  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn      = document.getElementById('login-btn');

  if (!validateLoginForm(email, password)) return;

  // Simulate async request
  btn.disabled   = true;
  btn.textContent = 'Signing in…';

  setTimeout(() => {
    const match = USERS.find(u => u.email === email && u.password === password);

    if (match) {
      saveSession(match);
      showAlert('login-alert', 'success', 'Login successful! Redirecting…');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
    } else {
      showAlert('login-alert', 'danger', 'Invalid email or password. Please try again.');
      btn.disabled    = false;
      btn.textContent = 'Sign In';
    }
  }, 600);
}

// ── Dashboard Guard & Init ────────────────────────────────────────────────────

function requireAuth() {
  const user = getSession();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

function initDashboard() {
  const user = requireAuth();
  if (!user) return;

  const nameEl = document.getElementById('user-name');
  const greetEl = document.getElementById('greeting-name');
  if (nameEl)  nameEl.textContent  = user.name;
  if (greetEl) greetEl.textContent = user.name.split(' ')[0];
}

function logout() {
  clearSession();
  window.location.href = 'login.html';
}

// ── Clear field errors on input ───────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  ['email', 'password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => clearFieldError(id, `${id}-error`));
    }
  });
});
