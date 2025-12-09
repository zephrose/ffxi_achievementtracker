const mongoose = require('mongoose');
const Item = require('./models/Item');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/simple-tabs-db';

async function migrate() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  // Find documents that still have `category` or missing `mainCategory`/`subCategory`/`isComplete`
  const docs = await Item.find({ $or: [ { category: { $exists: true } }, { mainCategory: { $exists: false } }, { subCategory: { $exists: false } }, { isComplete: { $exists: false } } ] }).lean().exec();

  if (!docs.length) {
    console.log('No documents require migration.');
    return mongoose.disconnect();
  }

  console.log(`Migrating ${docs.length} documents...`);

  const ops = docs.map(d => {
    const update = {};
    if (d.category && !d.mainCategory) update.mainCategory = d.category;
    if (!d.subCategory) update.subCategory = 'EtherealNexus';
    if (typeof d.isComplete === 'undefined') update.isComplete = false;
    // also remove old `category` field if present
    const updateDoc = { $set: update };
    if (d.category) updateDoc.$unset = { category: '' };

    return {
      updateOne: {
        filter: { _id: d._id },
        update: updateDoc
      }
    };
  });

  try {
    const res = await Item.bulkWrite(ops);
    console.log('Migration result:', res.result || res);
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    await mongoose.disconnect();
  }
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
