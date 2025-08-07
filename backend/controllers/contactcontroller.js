const db = require('../db');
require('dotenv').config();
// const sgMail = require('@sendgrid/mail');

// sgMail.setApiKey(process.env.SENDGRID_API_KEY);

exports.submitContactForm = (req, res) => {
  const { name, email, message, phone, service } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  if (phone && !/^\d{11}$/.test(phone)) {
    return res.status(400).json({ error: 'Phone number must be exactly 11 digits' });
  }

  const sql = `
    INSERT INTO contacts (name, email, message, phone, service) 
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [name, email, message, phone, service], function (err) {
    if (err) {
      console.error('❌ Insert Error:', err.message);
      return res.status(500).json({ error: 'Database insert failed' });
    }

    // Email sending logic (currently disabled)
    /*
    const msg = {
      to: process.env.EMAIL_RECEIVER,
      from: process.env.EMAIL_SENDER,
      subject: `New Booking from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nMessage:\n${message}`,
      html: `
        <h2>New Booking Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    };

    sgMail.send(msg)
      .then(() => {
        res.status(200).json({ success: true, id: this.lastID });
      })
      .catch(error => {
        console.error('❌ SendGrid Email Error:', error.message);
        res.status(500).json({ error: 'Email failed to send' });
      });
    */

    res.status(200).json({ success: true, id: this.lastID });
  });
};

exports.getAllContacts = (_, res) => {
  const sql = 'SELECT * FROM contacts ORDER BY created_at DESC';
  db.all(sql, (err, rows) => {
    if (err) {
      console.error('❌ Fetch Error:', err.message);
      return res.status(500).json({ error: 'Failed to retrieve data' });
    }

    res.json(rows);
  });
};
