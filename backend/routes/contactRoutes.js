const express = require('express');
const router = express.Router();
const {
  submitContactForm,
  getAllContacts,
} = require('../controllers/contactcontroller');
const authenticateAdmin = require('../middleware/auth');

router.post('/', submitContactForm);
router.get('/fetchdata', authenticateAdmin, getAllContacts);

module.exports = router;
