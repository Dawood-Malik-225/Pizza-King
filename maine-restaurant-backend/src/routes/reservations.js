const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Reservation = require('../models/Reservation');

const RESERVATIONS_FILE = path.join(__dirname, '../../data/reservations.json');

function ensureDir() {
  const dir = path.dirname(RESERVATIONS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readReservations() {
  ensureDir();
  if (!fs.existsSync(RESERVATIONS_FILE)) return [];
  try { return JSON.parse(fs.readFileSync(RESERVATIONS_FILE, 'utf8')); }
  catch { return []; }
}

function writeReservations(data) {
  ensureDir();
  fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(data, null, 2));
}

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

router.post('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const reservation = await Reservation.create(req.body);
      return res.json({ success: true, reservation });
    }
    const reservation = { _id: Date.now().toString(), ...req.body, status: 'pending', createdAt: new Date().toISOString() };
    const reservations = readReservations();
    reservations.push(reservation);
    writeReservations(reservations);
    res.json({ success: true, reservation });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const reservations = await Reservation.find().sort({ date: 1, time: 1 });
      return res.json({ success: true, reservations });
    }
    res.json({ success: true, reservations: readReservations() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const reservation = await Reservation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
      return res.json({ success: true, reservation });
    }
    const reservations = readReservations();
    const idx = reservations.findIndex(r => r._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Reservation not found' });
    reservations[idx].status = req.body.status;
    writeReservations(reservations);
    res.json({ success: true, reservation: reservations[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;