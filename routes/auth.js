const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { users } = require('../data/store');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'All fields required' });
    if (users.find(u => u.email === email))
      return res.status(400).json({ success: false, message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const user = { id: Date.now(), name, email, password: hashed, createdAt: new Date() };
    users.push(user);
    req.session.userId = user.id;
    req.session.userName = user.name;
    res.json({ success: true, message: 'Registered successfully', user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).json({ success: false, message: 'Invalid email or password' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ success: false, message: 'Invalid email or password' });
    req.session.userId = user.id;
    req.session.userName = user.name;
    res.json({ success: true, message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true, message: 'Logged out' });
});

// Check session
router.get('/me', (req, res) => {
  if (req.session.userId) {
    const user = users.find(u => u.id === req.session.userId);
    if (user) return res.json({ loggedIn: true, user: { id: user.id, name: user.name, email: user.email } });
  }
  res.json({ loggedIn: false });
});

module.exports = router;
