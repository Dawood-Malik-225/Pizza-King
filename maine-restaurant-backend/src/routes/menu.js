const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');

const MENU_FILE = path.join(__dirname, '../../data/menu.json');

function ensureDir() {
  const dir = path.dirname(MENU_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readMenu() {
  ensureDir();
  if (!fs.existsSync(MENU_FILE)) return [];
  try { return JSON.parse(fs.readFileSync(MENU_FILE, 'utf8')); }
  catch { return []; }
}

function writeMenu(items) {
  ensureDir();
  fs.writeFileSync(MENU_FILE, JSON.stringify(items, null, 2));
}

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    if (isMongoConnected()) {
      const query = category && category !== 'All' ? { category } : {};
      const items = await MenuItem.find(query).sort({ category: 1, name: 1 });
      return res.json({ success: true, items });
    }
    let items = readMenu();
    if (category && category !== 'All') items = items.filter(i => i.category === category);
    res.json({ success: true, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const item = await MenuItem.findById(req.params.id);
      return res.json({ success: true, item });
    }
    const items = readMenu();
    const item = items.find(i => i._id === req.params.id || i.id === req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, item });
  } catch (err) {
    res.status(404).json({ success: false, message: 'Item not found' });
  }
});

router.post('/', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const item = await MenuItem.create(req.body);
      return res.json({ success: true, item });
    }
    const items = readMenu();
    const newItem = { _id: Date.now().toString(), ...req.body, createdAt: new Date().toISOString() };
    items.push(newItem);
    writeMenu(items);
    res.json({ success: true, item: newItem });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
      return res.json({ success: true, item });
    }
    const items = readMenu();
    const idx = items.findIndex(i => i._id === req.params.id || i.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Item not found' });
    items[idx] = { ...items[idx], ...req.body };
    writeMenu(items);
    res.json({ success: true, item: items[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    if (isMongoConnected()) {
      await MenuItem.findByIdAndDelete(req.params.id);
      return res.json({ success: true, message: 'Item deleted' });
    }
    const items = readMenu();
    const idx = items.findIndex(i => i._id === req.params.id || i.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Item not found' });
    items.splice(idx, 1);
    writeMenu(items);
    res.json({ success: true, message: 'Item deleted' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.post('/seed', async (req, res) => {
  try {
    const base = 'https://images.unsplash.com/photo-';
    const w = '?w=500&q=80';
    const menuItems = [
      { name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella cheese and tomato sauce', price: 12.99, category: 'Pizza', image: base + '1628840042765-356cda07504e' + w, isAvailable: true },
      { name: 'Margherita Pizza', description: 'Fresh mozzarella, tomatoes, and basil', price: 10.99, category: 'Pizza', image: base + '1565299624946-b28f40a0ae38' + w, isAvailable: true },
      { name: 'BBQ Chicken Pizza', description: 'Grilled chicken with BBQ sauce and red onions', price: 14.99, category: 'Pizza', image: base + '1565299624946-b28f40a0ae38' + w, isAvailable: true },
      { name: 'Veggie Supreme Pizza', description: 'Bell peppers, mushrooms, onions, olives, tomatoes', price: 13.99, category: 'Pizza', image: base + '1604382355076-af4b0eb60143' + w, isAvailable: true },
      { name: 'Meat Lovers Pizza', description: 'Pepperoni, sausage, bacon, and ham', price: 15.99, category: 'Pizza', image: base + '1604382355076-af4b0eb60143' + w, isAvailable: true },
      { name: 'Hawaiian Pizza', description: 'Ham, pineapple, and mozzarella cheese', price: 13.99, category: 'Pizza', image: base + '1565299624946-b28f40a0ae38' + w, isAvailable: true },
      { name: 'Four Cheese Pizza', description: 'Mozzarella, parmesan, gorgonzola, ricotta', price: 14.99, category: 'Pizza', image: base + '1604382355076-af4b0eb60143' + w, isAvailable: true },
      { name: 'Buffalo Chicken Pizza', description: 'Spicy buffalo chicken with blue cheese', price: 14.99, category: 'Pizza', image: base + '1628840042765-356cda07504e' + w, isAvailable: true },
      { name: 'Mushroom Pizza', description: 'Creamy mushrooms and fresh spinach', price: 12.99, category: 'Pizza', image: base + '1565299624946-b28f40a0ae38' + w, isAvailable: true },
      { name: 'Supreme Pizza', description: 'Pepperoni, sausage, peppers, onions, olives', price: 15.99, category: 'Pizza', image: base + '1604382355076-af4b0eb60143' + w, isAvailable: true },
      { name: 'Classic Cheeseburger', description: 'Beef patty with cheddar, lettuce, tomato', price: 8.99, category: 'Burgers', image: base + '1568901346375-23c9450c58cd' + w, isAvailable: true },
      { name: 'Double Patty Burger', description: 'Two beef patties with cheese and sauce', price: 12.99, category: 'Burgers', image: base + '1553979459-d2229ba7433b' + w, isAvailable: true },
      { name: 'Bacon BBQ Burger', description: 'Crispy bacon, BBQ sauce, onion rings', price: 11.99, category: 'Burgers', image: base + '1550547660-d9450f859349' + w, isAvailable: true },
      { name: 'Mushroom Swiss Burger', description: 'Sauteed mushrooms and Swiss cheese', price: 10.99, category: 'Burgers', image: base + '1568901346375-23c9450c58cd' + w, isAvailable: true },
      { name: 'Veggie Burger', description: 'Plant-based patty with avocado', price: 9.99, category: 'Burgers', image: base + '1553979459-d2229ba7433b' + w, isAvailable: true },
      { name: 'Spicy Jalapeno Burger', description: 'Jalapenos, pepper jack cheese, chipotle', price: 10.99, category: 'Burgers', image: base + '1550547660-d9450f859349' + w, isAvailable: true },
      { name: 'Bacon Cheeseburger', description: 'Crispy bacon, American cheese, ketchup', price: 9.99, category: 'Burgers', image: base + '1568901346375-23c9450c58cd' + w, isAvailable: true },
      { name: 'Turkey Burger', description: 'Ground turkey patty with lettuce', price: 9.49, category: 'Burgers', image: base + '1553979459-d2229ba7433b' + w, isAvailable: true },
      { name: 'Classic Beef Burger', description: 'Juicy beef patty with all fixings', price: 10.99, category: 'Burgers', image: base + '1550547660-d9450f859349' + w, isAvailable: true },
      { name: 'Loaded Burger', description: 'Bacon, eggs, cheese, all fixings', price: 13.99, category: 'Burgers', image: base + '1568901346375-23c9450c58cd' + w, isAvailable: true },
      { name: 'Classic French Fries', description: 'Golden crispy fries with sea salt', price: 3.99, category: 'Fries & Sides', image: base + '1630384060421-cb20d0e0649d' + w, isAvailable: true },
      { name: 'Loaded Cheese Fries', description: 'Fries with cheese, bacon, sour cream', price: 5.99, category: 'Fries & Sides', image: base + '1546069901-ba9599a7e63c' + w, isAvailable: true },
      { name: 'Crispy Onion Rings', description: 'Crispy battered onion rings', price: 4.99, category: 'Fries & Sides', image: base + '1630384060421-cb20d0e0649d' + w, isAvailable: true },
      { name: 'Mozzarella Sticks', description: '6 crispy mozzarella with marinara', price: 6.99, category: 'Fries & Sides', image: base + '1561758033-d89a9ad46330' + w, isAvailable: true },
      { name: 'Chicken Wings', description: '8 crispy wings with sauce', price: 9.99, category: 'Fries & Sides', image: base + '1574484284002-952d92456975' + w, isAvailable: true },
      { name: 'Chicken Nuggets', description: '10 crispy nuggets with honey mustard', price: 6.99, category: 'Fries & Sides', image: base + '1546069901-ba9599a7e63c' + w, isAvailable: true },
      { name: 'Sweet Potato Fries', description: 'Crispy sweet potato with chipotle', price: 4.99, category: 'Fries & Sides', image: base + '1630384060421-cb20d0e0649d' + w, isAvailable: true },
      { name: 'Jalapeno Poppers', description: '6 spicy jalapeno with cream cheese', price: 6.49, category: 'Fries & Sides', image: base + '1561758033-d89a9ad46330' + w, isAvailable: true },
      { name: 'Garlic Bread', description: 'Crispy bread with garlic butter', price: 3.49, category: 'Fries & Sides', image: base + '1540189549336-e6e99c3679fe' + w, isAvailable: true },
      { name: 'Coleslaw', description: 'Creamy homemade coleslaw', price: 2.99, category: 'Fries & Sides', image: base + '1546069901-ba9599a7e63c' + w, isAvailable: true },
      { name: 'Coca-Cola', description: 'Ice cold classic Coca-Cola', price: 2.49, category: 'Cold Drinks', image: base + '1567103472667-6898f3a79cf2' + w, isAvailable: true },
      { name: 'Pepsi', description: 'Refreshing ice cold Pepsi', price: 2.49, category: 'Cold Drinks', image: base + '1488477181946-6428a0291777' + w, isAvailable: true },
      { name: 'Fresh Lemonade', description: 'Fresh squeezed lemonade', price: 3.49, category: 'Cold Drinks', image: base + '1567171466295-4afa63d45416' + w, isAvailable: true },
      { name: 'Iced Tea', description: 'Fresh brewed iced tea', price: 2.99, category: 'Cold Drinks', image: base + '1505252585461-04db1eb84625' + w, isAvailable: true },
      { name: 'Mango Smoothie', description: 'Fresh mango smoothie with cream', price: 4.99, category: 'Cold Drinks', image: base + '1546173159-315724a31696' + w, isAvailable: true },
      { name: 'Strawberry Shake', description: 'Creamy strawberry milkshake', price: 5.49, category: 'Cold Drinks', image: base + '1527661591475-527312dd65f5' + w, isAvailable: true },
      { name: 'Chocolate Shake', description: 'Rich chocolate milkshake', price: 5.49, category: 'Cold Drinks', image: base + '1559329007-40df8a9345d8' + w, isAvailable: true },
      { name: 'Vanilla Shake', description: 'Classic vanilla milkshake', price: 5.49, category: 'Cold Drinks', image: base + '1517701550927-30cf4ba1dba5' + w, isAvailable: true },
      { name: 'Orange Juice', description: 'Fresh squeezed orange juice', price: 3.99, category: 'Cold Drinks', image: base + '1505252585461-04db1eb84625' + w, isAvailable: true },
      { name: 'Cold Coffee', description: 'Iced coffee with cream', price: 4.49, category: 'Cold Drinks', image: base + '1517701550927-30cf4ba1dba5' + w, isAvailable: true },
      { name: 'Chocolate Brownie', description: 'Rich chocolate brownie with ice cream', price: 5.99, category: 'Desserts', image: base + '1571877227200-a0d98ea607e9' + w, isAvailable: true },
      { name: 'Chocolate Cake', description: 'Layers of chocolate cake with frosting', price: 6.99, category: 'Desserts', image: base + '1571877227200-a0d98ea607e9' + w, isAvailable: true },
      { name: 'Cheesecake', description: 'New York style with berry topping', price: 7.49, category: 'Desserts', image: base + '1551024601-bec78aea704b' + w, isAvailable: true },
      { name: 'Apple Pie', description: 'Warm apple pie with cinnamon', price: 5.99, category: 'Desserts', image: base + '1499636136210-6f4ee915583e' + w, isAvailable: true },
      { name: 'Ice Cream Sundae', description: 'Vanilla with hot fudge and cream', price: 5.49, category: 'Desserts', image: base + '1567620832903-9fc6debc209f' + w, isAvailable: true },
      { name: 'Fresh Donuts', description: '3 freshly baked donuts with glaze', price: 4.99, category: 'Desserts', image: base + '1551024601-bec78aea704b' + w, isAvailable: true },
      { name: 'Cookie Platter', description: 'Fresh baked cookies with chips', price: 4.49, category: 'Desserts', image: base + '1499636136210-6f4ee915583e' + w, isAvailable: true },
      { name: 'Tiramisu', description: 'Classic Italian with espresso', price: 7.99, category: 'Desserts', image: base + '1571877227200-a0d98ea607e9' + w, isAvailable: true },
      { name: 'Fruit Bowl', description: 'Fresh seasonal fruits with honey', price: 4.99, category: 'Desserts', image: base + '1567620832903-9fc6debc209f' + w, isAvailable: true },
      { name: 'Molten Lava Cake', description: 'Warm chocolate cake with molten center', price: 8.99, category: 'Desserts', image: base + '1571877227200-a0d98ea607e9' + w, isAvailable: true }
    ];
    if (isMongoConnected()) {
      await MenuItem.deleteMany({});
      await MenuItem.insertMany(menuItems);
    } else {
      writeMenu(menuItems);
    }
    res.json({ success: true, count: menuItems.length, message: 'Menu seeded successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;