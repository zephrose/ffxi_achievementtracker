const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  mainCategory: { type: String, required: true },
  subCategory: { type: String, required: true },
  location: { type: String, required: true },
  quest: { type: String, required: true },
  link: { type: String, required: true },
  isComplete: { type: Boolean, default: false },
});

module.exports = mongoose.model('Item', ItemSchema);
