const express = require('express');
const router = express.Router();
const Odyssey = require('../models/Odyssey');

// GET /api/odyssey - return all odyssey entries
router.get('/', async (req, res) => {
  try {
    const entries = await Odyssey.find().lean().exec();
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch odyssey entries' });
  }
});

// PUT /api/odyssey/bulk - accept array of updates: { _id, ...vengeance fields }
router.put('/bulk', async (req, res) => {
  const updates = req.body && req.body.updates;
  if (!Array.isArray(updates)) return res.status(400).json({ error: 'Invalid payload' });

  try {
    const ops = updates.map(u => {
      const set = {};
      ['vengeance0','vengeance15','vengeance20','vengeance25'].forEach(k => {
        if (typeof u[k] !== 'undefined') set[k] = !!u[k];
      });
      // allow updating descriptive fields if provided
      if (typeof u.monsterFamily !== 'undefined') set.monsterFamily = u.monsterFamily;
      if (typeof u.correspondingEquipment !== 'undefined') set.correspondingEquipment = u.correspondingEquipment;

      return {
        updateOne: {
          filter: { _id: u._id },
          update: { $set: set }
        }
      };
    });

    if (ops.length) await Odyssey.bulkWrite(ops);
    res.json({ ok: true, updated: ops.length });
  } catch (err) {
    console.error('Odyssey bulk update error', err);
    res.status(500).json({ error: 'Failed to update odyssey entries' });
  }
});

module.exports = router;
