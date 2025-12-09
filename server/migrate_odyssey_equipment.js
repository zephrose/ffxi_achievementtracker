const mongoose = require('mongoose');
const Odyssey = require('./models/Odyssey');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/simple-tabs-db';

async function migrate() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  const docs = await Odyssey.find().lean().exec();
  const ops = [];

  docs.forEach(d => {
    if (!d) return;
    const ce = d.correspondingEquipment;
    if (!ce) return;

    // if already an array, skip
    if (Array.isArray(ce)) return;

    // If a string, split on '·' or '·' surrounded or commas
    const parts = ce.split(/\s*·\s*|,\s*/).map(s => s.trim()).filter(Boolean);
    ops.push({
      updateOne: {
        filter: { _id: d._id },
        update: { $set: { correspondingEquipment: parts } }
      }
    });
  });

  if (!ops.length) {
    console.log('No odyssey equipment fields needed migration');
    await mongoose.disconnect();
    return;
  }

  try {
    const res = await Odyssey.bulkWrite(ops);
    console.log('Migrated odyssey equipment fields:', res.result || res);
  } catch (err) {
    console.error('Migration failed', err);
  } finally {
    await mongoose.disconnect();
  }
}

migrate().catch(err => { console.error(err); process.exit(1); });
