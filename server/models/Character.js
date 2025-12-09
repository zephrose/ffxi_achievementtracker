const mongoose = require('mongoose');

const CharacterSchema = new mongoose.Schema({
  name: { type: String, required: true },

  // combat jobs
  warrior: { type: Number, default: 0 }, warriorIsMaster: { type: Boolean, default: false },
  monk: { type: Number, default: 0 }, monkIsMaster: { type: Boolean, default: false },
  whiteMage: { type: Number, default: 0 }, whiteMageIsMaster: { type: Boolean, default: false },
  blackMage: { type: Number, default: 0 }, blackMageIsMaster: { type: Boolean, default: false },
  redMage: { type: Number, default: 0 }, redMageIsMaster: { type: Boolean, default: false },
  thief: { type: Number, default: 0 }, thiefIsMaster: { type: Boolean, default: false },
  paladin: { type: Number, default: 0 }, paladinIsMaster: { type: Boolean, default: false },
  darkKnight: { type: Number, default: 0 }, darkKnightIsMaster: { type: Boolean, default: false },
  beastmaster: { type: Number, default: 0 }, beastmasterIsMaster: { type: Boolean, default: false },
  bard: { type: Number, default: 0 }, bardIsMaster: { type: Boolean, default: false },
  ranger: { type: Number, default: 0 }, rangerIsMaster: { type: Boolean, default: false },
  summoner: { type: Number, default: 0 }, summonerIsMaster: { type: Boolean, default: false },
  samurai: { type: Number, default: 0 }, samuraiIsMaster: { type: Boolean, default: false },
  ninja: { type: Number, default: 0 }, ninjaIsMaster: { type: Boolean, default: false },
  dragoon: { type: Number, default: 0 }, dragoonIsMaster: { type: Boolean, default: false },
  blueMage: { type: Number, default: 0 }, blueMageIsMaster: { type: Boolean, default: false },
  corsair: { type: Number, default: 0 }, corsairIsMaster: { type: Boolean, default: false },
  puppetmaster: { type: Number, default: 0 }, puppetmasterIsMaster: { type: Boolean, default: false },
  dancer: { type: Number, default: 0 }, dancerIsMaster: { type: Boolean, default: false },
  scholar: { type: Number, default: 0 }, scholarIsMaster: { type: Boolean, default: false },
  geomancer: { type: Number, default: 0 }, geomancerIsMaster: { type: Boolean, default: false },
  runeFencer: { type: Number, default: 0 }, runeFencerIsMaster: { type: Boolean, default: false },

  // crafting skills
  woodworking: { type: Number, default: 0 },
  smithing: { type: Number, default: 0 },
  goldsmithing: { type: Number, default: 0 },
  clothcraft: { type: Number, default: 0 },
  leathercraft: { type: Number, default: 0 },
  bonecraft: { type: Number, default: 0 },
  alchemy: { type: Number, default: 0 },
  cooking: { type: Number, default: 0 }
});

module.exports = mongoose.model('Character', CharacterSchema);
