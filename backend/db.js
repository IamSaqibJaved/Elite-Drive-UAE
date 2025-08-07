// db.js
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('❌ DB Connection Error:', err.message);
  } else {
    console.log('✅ Connected to SQLite database.');
  }
});

// Create contacts table
db.run(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) console.error('❌ Contacts table error:', err.message);
});

// Create users table
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) console.error('❌ Users table error:', err.message);
});

// Insert default admin with bcrypt password hash
// const insertAdmin = async () => {
//   db.get(`SELECT * FROM users WHERE email = ?`, ['admin@gmail.com'], async (err, row) => {
//     if (err) return console.error('❌ Select error:', err.message);

//     if (!row) {
//       const hashedPassword = await bcrypt.hash('admin123', 10);
//       db.run(`
//         INSERT INTO users (email, password, role) 
//         VALUES (?, ?, ?)`,
//         ['admin@gmail.com', hashedPassword, 'admin'],
//         (err) => {
//           if (err) console.error('❌ Insert admin error:', err.message);
//           else console.log('✅ Admin user created.');
//         }
//       );
//     } else {
//       console.log('ℹ️ Admin already exists.');
//     }
//   });
// };

// insertAdmin();

module.exports = db;
