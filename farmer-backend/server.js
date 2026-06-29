// server.js
const express = require('express');
const cors = require('cors');
const cropRoutes = require('./routes/cropRoutes');
const { pool } = require('./models/db'); // Just to verify DB connection

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON request bodies

// Test DB connection (optional)
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err);
  } else {
    console.log('✅ MySQL connected!');
    connection.release(); // Done
  }
});

// Routes
app.use('/api/crops', cropRoutes);

// Default Route
app.get('/', (req, res) => {
  res.send('🌾 LFSS Backend is running!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
