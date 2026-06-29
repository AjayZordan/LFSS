// data/db.js
const mysql = require('mysql2');
const util = require('util');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',         // 🔁 Change this if your username is different
  password: 'Ajayarti@0423',         // 🔁 Set your MySQL root password if needed
  database: 'farmerdb', // 🔁 Make sure this DB exists (we’ll create it if not)
  connectionLimit: 10
});

// Optional: Use async/await with pool.query
pool.query = util.promisify(pool.query);

const connectDB = () => {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error('❌ MySQL Connection Failed:', err);
    } else {
      console.log('✅ MySQL Connected Successfully');
      connection.release(); // release the connection back to the pool
    }
  });
};

module.exports = connectDB;
module.exports.pool = pool; // to use pool elsewhere (like in cropController)
