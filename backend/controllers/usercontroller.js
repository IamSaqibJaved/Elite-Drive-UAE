const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

// LOGIN CONTROLLER
exports.Login = (req, res) => {
  const { email, password } = req.body;

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) return res.status(500).json({ error: 'Server error' });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid email or password' });

    if (user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      token,
      role: user.role,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  });
};

// DASHBOARD CONTROLLER
exports.getAdminDashboard = (req, res) => {
  const admin = req.user;

  res.status(200).json({
    message: `Welcome, Admin ${admin.email}`,
    admin: {
      id: admin.id,
      email: admin.email,
      role: admin.role
    }
  });
};
