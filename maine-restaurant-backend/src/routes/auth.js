const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const User = require('../models/User');

const DATA_DIR = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function readUsers() {
  try {
    if (fs.existsSync(USERS_FILE)) return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  } catch {}
  return [];
}

function writeUsers(users) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

async function mongoOp(promise) {
  try {
    const result = await Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('MongoDB timeout')), 5000))
    ]);
    return { ok: true, data: result };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const users = readUsers();
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (mongoose.connection.readyState === 1) {
      const existing = await mongoOp(User.findOne({ email }));
      if (existing.ok && existing.data) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }
      if (existing.ok) {
        const created = await mongoOp(User.create({ name, email, password: hashedPassword }));
        if (created.ok) {
          const user = created.data;
          const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
          return res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
        }
      }
    }

    const newUser = { id: Date.now().toString(), name, email, password: hashedPassword, role: 'user', createdAt: new Date().toISOString() };
    users.push(newUser);
    writeUsers(users);
    const token = jwt.sign({ id: newUser.id, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token, user: { id: newUser.id, name: newUser.name, email: newUser.email, role: 'user' } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (mongoose.connection.readyState === 1) {
      const result = await mongoOp(User.findOne({ email }));
      if (result.ok && result.data) {
        const user = result.data;
        if (await bcrypt.compare(password, user.password)) {
          const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
          return res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
        }
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
    }

    const users = readUsers();
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (mongoose.connection.readyState === 1) {
      const result = await mongoOp(User.findById(decoded.id).select('-password'));
      if (result.ok && result.data) {
        const user = result.data;
        return res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
      }
    }

    const users = readUsers();
    const user = users.find(u => u.id === decoded.id || u.id === decoded.id.toString());
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    if (email !== adminEmail || password !== adminPassword) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    const token = jwt.sign({ id: 'admin', role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token, user: { id: 'admin', name: 'Admin', email, role: 'admin' } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
