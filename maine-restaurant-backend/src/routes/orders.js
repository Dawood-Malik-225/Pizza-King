const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Order = require('../models/Order');

const ORDERS_FILE = path.join(__dirname, '../../data/orders.json');

function ensureDir() {
  const dir = path.dirname(ORDERS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readOrders() {
  ensureDir();
  if (!fs.existsSync(ORDERS_FILE)) return [];
  try { return JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8')); }
  catch { return []; }
}

function writeOrders(orders) {
  ensureDir();
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
}

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

router.post('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const order = await Order.create(req.body);
      return res.json({ success: true, order });
    }
    const order = { _id: Date.now().toString(), orderId: 'PK' + Date.now(), ...req.body, createdAt: new Date().toISOString() };
    const orders = readOrders();
    orders.unshift(order);
    writeOrders(orders);
    res.json({ success: true, order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json({ success: true, orders });
    }
    res.json({ success: true, orders: readOrders() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/user/:email', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const orders = await Order.find({ 'customer.email': req.params.email }).sort({ createdAt: -1 });
      return res.json({ success: true, orders });
    }
    const orders = readOrders().filter(o => o.customer?.email === req.params.email);
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const order = await Order.findById(req.params.id);
        if (order) return res.json({ success: true, order });
      } catch {}
      const order = await Order.findOne({ orderId: req.params.id });
      if (order) return res.json({ success: true, order });
    }
    const orders = readOrders();
    const order = orders.find(o => o._id === req.params.id || o.orderId === req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(404).json({ success: false, message: 'Order not found' });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (order) return res.json({ success: true, order });
      } catch {}
      const order = await Order.findOneAndUpdate({ orderId: req.params.id }, { status: req.body.status }, { new: true });
      if (order) return res.json({ success: true, order });
    }
    const orders = readOrders();
    const idx = orders.findIndex(o => o._id === req.params.id || o.orderId === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Order not found' });
    orders[idx].status = req.body.status;
    writeOrders(orders);
    res.json({ success: true, order: orders[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id/payment', async (req, res) => {
  try {
    if (isMongoConnected()) {
      try {
        const order = await Order.findByIdAndUpdate(req.params.id, { paymentStatus: req.body.status, stripePaymentId: req.body.paymentId }, { new: true });
        if (order) return res.json({ success: true, order });
      } catch {}
      const order = await Order.findOneAndUpdate({ orderId: req.params.id }, { paymentStatus: req.body.status, stripePaymentId: req.body.paymentId }, { new: true });
      if (order) return res.json({ success: true, order });
    }
    const orders = readOrders();
    const idx = orders.findIndex(o => o._id === req.params.id || o.orderId === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Order not found' });
    orders[idx].paymentStatus = req.body.status;
    orders[idx].stripePaymentId = req.body.paymentId;
    writeOrders(orders);
    res.json({ success: true, order: orders[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;