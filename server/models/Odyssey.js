const mongoose = require('mongoose');

const OdysseySchema = new mongoose.Schema({
  name: { type: String, required: true },
  tier: { type: String, required: true }, // expect roman numerals I, II, III, IV
  vengeance0: { type: Boolean, default: false },
  vengeance15: { type: Boolean, default: false },
  vengeance20: { type: Boolean, default: false },
  vengeance25: { type: Boolean, default: false },
  monsterFamily: { type: String, default: '' },
  correspondingEquipment: { type: [String], default: [] }
});

module.exports = mongoose.model('Odyssey', OdysseySchema);
