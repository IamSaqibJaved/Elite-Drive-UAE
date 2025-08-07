const express = require('express');
const router = express.Router();
const { Login, getAdminDashboard } = require('../controllers/usercontroller');
const authenticateAdmin = require('../middleware/auth');

router.post('/login', Login);
router.get('/dashboard', authenticateAdmin, getAdminDashboard);

module.exports = router;
