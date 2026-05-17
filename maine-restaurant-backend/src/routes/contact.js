const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Contact = require('../models/Contact');

const CONTACTS_FILE = path.join(__dirname, '../../data/contacts.json');

function ensureDir() {
  const dir = path.dirname(CONTACTS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(CONTACTS_FILE)) fs.writeFileSync(CONTACTS_FILE, '[]');
}

function readContacts() {
  ensureDir();
  try { return JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf8')); }
  catch { return []; }
}

function writeContacts(contacts) {
  ensureDir();
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2));
}

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, subject, and message are required' });
    }
    if (isMongoConnected()) {
      const contact = await Contact.create({ name, email, phone, subject, message });
      res.json({ success: true, contact });
    } else {
      const contacts = readContacts();
      const newContact = { id: Date.now().toString(), name, email, phone, subject, message, status: 'new', createdAt: new Date().toISOString() };
      contacts.unshift(newContact);
      writeContacts(contacts);
      res.json({ success: true, contact: newContact });
    }
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      return res.json({ success: true, contacts });
    }
    res.json({ success: true, contacts: readContacts() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const contact = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (contact) return res.json({ success: true, contact });
      } catch {}
      const contact = await Contact.findOneAndUpdate({ _id: req.params.id }, { status: req.body.status }, { new: true });
      if (contact) return res.json({ success: true, contact });
    }
    const contacts = readContacts();
    const idx = contacts.findIndex(c => c.id === req.params.id || c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Contact not found' });
    contacts[idx].status = req.body.status;
    writeContacts(contacts);
    res.json({ success: true, contact: contacts[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id/reply', async (req, res) => {
  try {
    const { reply } = req.body;
    if (!reply) return res.status(400).json({ success: false, message: 'Reply is required' });
    if (isMongoConnected()) {
      try {
        const contact = await Contact.findByIdAndUpdate(req.params.id, { reply, status: 'replied' }, { new: true });
        if (contact) return res.json({ success: true, contact });
      } catch {}
      const contact = await Contact.findOneAndUpdate({ _id: req.params.id }, { reply, status: 'replied' }, { new: true });
      if (contact) return res.json({ success: true, contact });
    }
    const contacts = readContacts();
    const idx = contacts.findIndex(c => c.id === req.params.id || c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Contact not found' });
    contacts[idx].reply = reply;
    contacts[idx].status = 'replied';
    writeContacts(contacts);
    res.json({ success: true, contact: contacts[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;