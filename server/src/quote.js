import { Router } from 'express';
import nodemailer from 'nodemailer';
import { rateLimit } from './util.js';
import { clean, isEmail, normalizeContactPhone } from './validators.js';

const router = Router();

/** Emails a quote request to PYD. Nothing is written to the database. */
router.post('/', rateLimit(8), async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot for bots
  const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');
  const name = oneLine(b.name, 120);
  const email = oneLine(b.email, 160);
  const phone = normalizeContactPhone(b.phone);
  const service = oneLine(b.service, 120);
  const message = clean(b.message, 2000);
  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name' });
  if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address' });
  if (!phone) return res.status(400).json({ error: 'Enter a valid mobile number' });
  if (!service) return res.status(400).json({ error: 'Please choose a service' });

  const { SMTP_USER, SMTP_PASS, QUOTE_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return res.status(503).json({ error: 'Email sending is not set up yet' });
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: `"PYD Website" <${SMTP_USER}>`,
      to: QUOTE_TO || 'pydinfinitysolutions@gmail.com',
      replyTo: email,
      subject: `Quote request: ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nMobile: ${phone}\nService: ${service}\n\n${message}`
    });
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error('[quote] mail failed:', e.message);
    res.status(502).json({ error: 'Could not send the email' });
  }
});

export default router;
