const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const ContactMessage = require('../models/ContactMessage');

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// POST contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Save to database
    const contactMessage = new ContactMessage({ name, email, message });
    await contactMessage.save();

    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    // Send auto-reply to user
    const autoReplyOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting Omer Abdulshafi',
      html: `
        <h3>Thank you for your message, ${name}!</h3>
        <p>I have received your message and will get back to you as soon as possible.</p>
        <p>Best regards,</p>
        <p><strong>Omer Abdulshafi Abdulrahman</strong></p>
        <p>Full-Stack Developer & Public Health Student</p>
      `
    };

    await transporter.sendMail(autoReplyOptions);

    res.status(201).json({ 
      success: true, 
      message: 'Message sent successfully!' 
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error sending message. Please try again.' 
    });
  }
});

module.exports = router;