const express = require('express');
const router = express.Router();
const {
  submitContactForm,
  getAllContacts,
} = require('../controllers/contactcontroller');

router.post('/', submitContactForm);
router.get('/', getAllContacts);

module.exports = router;
