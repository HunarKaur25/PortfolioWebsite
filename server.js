const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('.', {
  dotfiles: 'deny',
  index: 'index.html',
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));
app.use(express.json());

// Rate limiting (simple in-memory)
const submissions = new Map();

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Rate limit: max 3 per IP per hour
  const ip = req.ip;
  const now = Date.now();
  const hourAgo = now - 3600000;
  if (!submissions.has(ip)) submissions.set(ip, []);
  const ipSubs = submissions.get(ip).filter(t => t > hourAgo);
  submissions.set(ip, ipSubs);
  if (ipSubs.length >= 3) {
    return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
  }
  ipSubs.push(now);

  try {
    if (process.env.SMTP_HOST) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: 'hunarkaur25@gmail.com',
        subject: `Portfolio Contact: ${name.trim()}`,
        text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`,
        replyTo: email.trim(),
      });
    } else {
      console.log('--- New Contact Submission ---');
      console.log(`Name: ${name.trim()}`);
      console.log(`Email: ${email.trim()}`);
      console.log(`Message: ${message.trim()}`);
      console.log('---');
    }
    res.json({ success: true });
  } catch (err) {
    console.error('Email send error:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
