const express = require('express');
const router = express.Router();
const Character = require('../models/Character');

// GET /api/characters - list all characters
router.get('/', async (req, res) => {
  try {
    const chars = await Character.find().lean().exec();
    res.json(chars);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch characters' });
  }
});

// POST /api/characters - create
router.post('/', async (req, res) => {
  try {
    const doc = new Character(req.body);
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create character', details: err.message });
  }
});

// PUT /api/characters/:id - update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Character.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true }).lean().exec();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update character' });
  }
});

// DELETE /api/characters/:id - remove
router.delete('/:id', async (req, res) => {
  try {
    await Character.findByIdAndDelete(req.params.id).exec();
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete character' });
  }
});

module.exports = router;
