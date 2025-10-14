// import modules
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 8080;

// middleware
app.use(bodyParser.json());

// data Array (sports)
let sports = ['Soccer', 'Handball', 'Volleyball', 'Cricket', 'Swimming'];

// GET all items
app.get('/api/kadinchawahitems', (req, res) => {
  const items = sports.map((sport, index) => ({ id: index, name: sport }));
  res.json(items);
});

// GET item by ID
app.get('/api/kadinchawahitems/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < sports.length) {
    res.json({ id, name: sports[id] });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// POST add new item
app.post('/api/kadinchawahitems', (req, res) => {
  const { sportName } = req.body;
  if (!sportName) {
    return res.status(400).json({ message: 'sportName is required' });
  }
  sports.push(sportName);
  res.status(201).json({ message: 'Item added successfully', sports });
});

// PUT update item by ID
app.put('/api/kadinchawahitems/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { sportName } = req.body;
  if (id >= 0 && id < sports.length) {
    sports[id] = sportName || sports[id];
    res.json({ message: 'Item updated successfully', id, updatedItem: sports[id] });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// DELETE item by ID
app.delete('/api/kadinchawahitems/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < sports.length) {
    const removed = sports.splice(id, 1);
    res.json({ message: 'Item deleted successfully', removed });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// this will run the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});