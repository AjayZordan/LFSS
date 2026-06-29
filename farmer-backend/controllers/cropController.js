// controllers/cropController.js
const { pool } = require('../models/db');

// Example: Hardcoded data map (you can load from DB or JSON later)
const cropDataMap = {
  // Key format: season(bin) + city(octal) + soil(hex)
  '010112': ['Rice', 'Wheat'],
  '001206': ['Maize', 'Bajra'],
  '100105': ['Cotton', 'Sugarcane']
  // Add more mappings
};

const convertToKey = (season, city, soil) => {
  const seasonBin = parseInt(season).toString(2).padStart(2, '0');
  const cityOct = parseInt(city).toString(8).padStart(2, '0');
  const soilHex = parseInt(soil).toString(16).padStart(2, '0');
  return seasonBin + cityOct + soilHex;
};

const getCrops = (req, res) => {
  const { season, city, soil } = req.body;

  if (!season || !city || !soil) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const key = convertToKey(season, city, soil);

  const crops = cropDataMap[key];

  if (crops) {
    res.json({ key, crops });
  } else {
    res.json({ key, crops: ['No data found for this combination'] });
  }
};

module.exports = { getCrops };
