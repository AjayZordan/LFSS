// routes/cropRoutes.js
const express = require('express');
const router = express.Router();
const { getCrops } = require('../controllers/cropController');

// POST /api/crops
router.post('/', getCrops);

module.exports = router;
