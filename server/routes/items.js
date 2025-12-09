const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET /api/items - return all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().lean().exec();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// PUT /api/items/bulk - accept array of updates: { _id, isComplete }
router.put('/bulk', async (req, res) => {
  const updates = req.body && req.body.updates;
  if (!Array.isArray(updates)) return res.status(400).json({ error: 'Invalid payload' });

  try {
    const ops = updates.map(u => ({
      updateOne: {
        filter: { _id: u._id },
        update: { $set: { isComplete: !!u.isComplete } }
      }
    }));

    if (ops.length) {
      await Item.bulkWrite(ops);
    }

    res.json({ ok: true, updated: ops.length });
  } catch (err) {
    console.error('Bulk update error', err);
    res.status(500).json({ error: 'Failed to update items' });
  }
});

module.exports = router;
