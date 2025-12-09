const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const itemsRoute = require('./routes/items');
const odysseyRoute = require('./routes/odyssey');
const charactersRoute = require('./routes/characters');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/simple-tabs-db';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/items', itemsRoute);
app.use('/api/odyssey', odysseyRoute);
app.use('/api/characters', charactersRoute);

app.get('/', (req, res) => res.send('Simple Tabs API')); 

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
