import { Router } from 'express';
import multer from 'multer';
import nodemailer from 'nodemailer';
import { rateLimit } from './util.js';
import { clean, isEmail, isHttpUrl, normalizeContactPhone } from './validators.js';

const router = Router();

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_EXT = /\.(pdf|doc|docx)$/i;

const uploadResume = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_RESUME_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_RESUME_EXT.test(file.originalname || '')) {
      cb(new Error('Resume must be a PDF, DOC or DOCX file'));
      return;
    }
    cb(null, true);
  }
}).single('resume');

function handleResumeUpload(req, res, next) {
  uploadResume(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Resume file must be 5 MB or smaller' });
    }
    return res.status(400).json({ error: err.message || 'Invalid resume file' });
  });
}

/** Emails an internship or freelance role application (with resume attachment) to PYD. */
router.post('/apply', rateLimit(8), handleResumeUpload, async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot

  const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');
  const roleTitle = oneLine(b.role_title, 120);
  const roleKind = oneLine(b.role_kind, 40) || 'Opportunity';
  const fullName = oneLine(b.full_name, 120);
  const email = oneLine(b.email, 160);
  const phone = normalizeContactPhone(b.phone);
  const location = oneLine(b.location, 120);
  const linkedinUrl = clean(b.linkedin_url, 300);
  const githubUrl = clean(b.github_url, 300);
  const portfolioUrl = clean(b.portfolio_url, 300);
  const message = clean(b.message, 3000);

  if (!roleTitle) return res.status(400).json({ error: 'Role is required' });
  if (fullName.length < 2) return res.status(400).json({ error: 'Please enter your full name' });
  if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address' });
  if (!phone) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' });
  if (!linkedinUrl || !isHttpUrl(linkedinUrl)) {
    return res.status(400).json({ error: 'A valid LinkedIn link (http:// or https://) is required' });
  }
  if (!githubUrl || !isHttpUrl(githubUrl)) {
    return res.status(400).json({ error: 'A valid GitHub link (http:// or https://) is required' });
  }
  if (portfolioUrl && !isHttpUrl(portfolioUrl)) {
    return res.status(400).json({ error: 'Portfolio link must start with http:// or https://' });
  }
  if (!req.file) {
    return res.status(400).json({ error: 'Please upload your resume (PDF, DOC or DOCX, max 5 MB)' });
  }
  if (message.length < 10) return res.status(400).json({ error: 'Please add a short note about your skills' });

  const { SMTP_USER, SMTP_PASS, CAREERS_TO, QUOTE_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return res.status(503).json({ error: 'Email sending is not set up yet' });
  }

  const recipient = CAREERS_TO || QUOTE_TO || 'pydinfinitysolutions@gmail.com';
  const safeFilename = (req.file.originalname || 'resume.pdf').replace(/[\r\n]+/g, ' ').slice(0, 120);
  const text = [
    `Role: ${roleTitle} (${roleKind})`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    location ? `Location: ${location}` : null,
    `LinkedIn: ${linkedinUrl}`,
    `GitHub: ${githubUrl}`,
    portfolioUrl ? `Portfolio: ${portfolioUrl}` : null,
    `Resume attached: ${safeFilename}`,
    '',
    'Message:',
    message
  ]
    .filter((line) => line !== null)
    .join('\n');

  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: `"PYD Website" <${SMTP_USER}>`,
      to: recipient,
      replyTo: email,
      subject: `${roleKind} Application: ${roleTitle} — ${fullName}`,
      text,
      attachments: [
        {
          filename: safeFilename,
          content: req.file.buffer,
          contentType: req.file.mimetype
        }
      ]
    });
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error('[careers] mail failed:', e.message);
    res.status(502).json({ error: 'Could not send the email' });
  }
});

export default router;
