const mongoose = require('mongoose');
const Item = require('./models/Item');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI  || 'mongodb://localhost:27017/simple-tabs-db';

const Odyssey = require('./models/Odyssey');

const sampleItems = [
  { title: 'Tiamat',                    mainCategory: 'Notorious Monsters', subCategory: 'Open World',       location: 'Red',    quest: 'Small' , link: 'none', isComplete: false },
  { title: 'Jourmy',                    mainCategory: 'Notorious Monsters', subCategory: 'Open World',       location: 'Green',  quest: 'Large' , link: 'none', isComplete: false },
  { title: 'Vrtra',                     mainCategory: 'Notorious Monsters', subCategory: 'Open World',       location: 'Yellow', quest: 'Medium', link: 'none', isComplete: false },
  { title: 'Behemoth',                  mainCategory: 'Notorious Monsters', subCategory: 'Open World',       location: 'Purple', quest: 'Small' , link: 'none', isComplete: false },
  { title: 'Adamantoise',               mainCategory: 'Notorious Monsters', subCategory: 'Open World',       location: 'Orange', quest: 'Large' , link: 'none', isComplete: false },
  { title: 'Averter of the Apocalypse', mainCategory: 'Missions', subCategory: 'Chains of Promathia',     location: 'Red',    quest: 'Small' , link: 'none', isComplete: false },
  { title: 'Crystal Warrior',           mainCategory: 'Missions', subCategory: 'Rise of Zilart',           location: 'Green',  quest: 'Large' , link: 'none', isComplete: false },
  { title: 'Master Warrior',            mainCategory: 'Character Jobs and Skills', subCategory: 'Master Levels',  location: 'Yellow', quest: 'Medium', link: 'none', isComplete: false },
  { title: 'Master Leatherworker',      mainCategory: 'Character Jobs and Skills', subCategory: 'Crafting Levels',  location: 'Yellow', quest: 'Medium', link: 'none', isComplete: false },
  { title: 'Tarrasic Park',             mainCategory: 'Battlefields', subCategory: 'ENM',          location: 'Purple', quest: 'Small' , link: 'none', isComplete: false },
  { title: 'The Brothers',              mainCategory: 'Battlefields', subCategory: 'Macrocosmic',          location: 'Purple', quest: 'Small' , link: 'none', isComplete: false },
  { title: 'The Shadow Lord Battle',    mainCategory: 'Battlefields', subCategory: 'High Tier Merit Battlefield',          location: 'Purple', quest: 'Small' , link: 'none', isComplete: false },
  { title: 'Stock and Awe I',           mainCategory: 'Campaign Operations', subCategory: 'Bastok',     location: 'Bastok Market(S)', quest: 'Large' , link: 'none', isComplete: false },
  { title: 'Stock and Awe I',           mainCategory: 'Campaign Operations', subCategory: 'Sandoria',     location: 'Southern Sandoria(S)', quest: 'Large' , link: 'none', isComplete: false },
  { title: 'Stock and Awe I',           mainCategory: 'Campaign Operations', subCategory: 'Windurst',     location: 'Windurst Waters(S)', quest: 'Large' , link: 'none', isComplete: false }
];

const sampleOdyssey = [
  // Atonement 1
  { name: 'Dealan-dhe', tier: 'I', monsterFamily: 'Twitherym', correspondingEquipment: ['Hesperiidae'] },
  { name: 'Sgili', tier: 'I', monsterFamily: 'Umbril', correspondingEquipment: ['Epitaph'] },
  { name: 'U Bnai', tier: 'I', monsterFamily: 'Acuex', correspondingEquipment: ['Neo Animator'] },
  { name: 'Gogmagog', tier: 'I', monsterFamily: 'Dullahan', correspondingEquipment: ['Coiste Bodhar'] },

  // Atonement 2
  { name: 'Aristaeus', tier: 'II', monsterFamily: 'Chapuli', correspondingEquipment: ['Acrontica'] },
  { name: 'Raskovniche', tier: 'II', monsterFamily: 'Snapweed', correspondingEquipment: ['Beithir Ring'] },
  { name: 'Marmorkrebs', tier: 'II', monsterFamily: 'Craklaw', correspondingEquipment: ['Tsuru'] },
  { name: 'Gigelorum', tier: 'II', monsterFamily: 'Matamata', correspondingEquipment: ['Schere Earring'] },
  { name: 'Procne', tier: 'II', monsterFamily: 'Tulfaire', correspondingEquipment: ['Tellen Belt'] },
  { name: 'Henwen', tier: 'II', monsterFamily: 'Raaz', correspondingEquipment: ['Obstin. Sash'] },

  // Atonement 3
  { name: 'Xevioso', tier: 'III', monsterFamily: 'Bztavian', correspondingEquipment: ["Ikenga's Attire","Ikenga's Axe","Ikenga's Lance","Kunimitsu"] },
  { name: 'Ngai', tier: 'III', monsterFamily: 'Rockfin', correspondingEquipment: ["Gleti's Armor","Gleti's Crossbow","Gleti's Knife","Gekkei"] },
  { name: 'Kalunga', tier: 'III', monsterFamily: 'Gabbrath', correspondingEquipment: ["Sakpata's Armor","Sakpata's Fists","Sakpata's Sword"] },
  { name: 'Ongo', tier: 'III', monsterFamily: 'Waktza', correspondingEquipment: ["Agwu's Attire","Agwu's Axe","Agwu's Claymore","Agwu's Scythe"] },
  { name: 'Mboze', tier: 'III', monsterFamily: 'Yggdreant', correspondingEquipment: ["Bunzi's Attire","Bunzi's Chopper","Bunzi's Rod"] },
  { name: 'Arebati', tier: 'III', monsterFamily: 'Cehuetzi', correspondingEquipment: ["Mpaca's Attire","Mpaca's Bow","Mpaca's Staff"] },

  // Atonement 4
  { name: 'Bumba', tier: 'IV', monsterFamily: 'Wyrm', correspondingEquipment: ['Nyame Armor'] }
];

const sampleCharacters = [
  {
    name: 'Koenignovi',
    warrior: 99, warriorIsMaster: false,
    monk: 99, monkIsMaster: true,
    whiteMage: 60, whiteMageIsMaster: false,
    blackMage: 99, blackMageIsMaster: false,
    redMage: 99, redMageIsMaster: true,
    thief: 65, thiefIsMaster: false,
    paladin: 99, paladinIsMaster: true,
    darkKnight: 10, darkKnightIsMaster: false,
    beastmaster: 30, beastmasterIsMaster: false,
    bard: 20, bardIsMaster: false,
    ranger: 25, rangerIsMaster: false,
    summoner: 15, summonerIsMaster: false,
    samurai: 5, samuraiIsMaster: false,
    ninja: 0, ninjaIsMaster: false,
    dragoon: 45, dragoonIsMaster: false,
    blueMage: 99, blueMageIsMaster: true,
    corsair: 0, corsairIsMaster: false,
    puppetmaster: 0, puppetmasterIsMaster: false,
    dancer: 0, dancerIsMaster: false,
    scholar: 0, scholarIsMaster: false,
    geomancer: 0, geomancerIsMaster: false,
    runeFencer: 0, runeFencerIsMaster: false,

    woodworking: 40,
    smithing: 30,
    goldsmithing: 20,
    clothcraft: 10,
    leathercraft: 15,
    bonecraft: 0,
    alchemy: 5,
    cooking: 12
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  await Item.deleteMany({});
  await Item.insertMany(sampleItems);
  await Odyssey.deleteMany({});
  await Odyssey.insertMany(sampleOdyssey);
  // seed characters
  const Character = require('./models/Character');
  await Character.deleteMany({});
  await Character.insertMany(sampleCharacters);
  console.log('Seeded items >>:', MONGO_URI);
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
