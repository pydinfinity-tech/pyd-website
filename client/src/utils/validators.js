// Keep in sync with server/src/validators.js
export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export const isEmail = (v) => EMAIL_RE.test(String(v || '').trim());

/** Returns the 10-digit Indian mobile number, or null if invalid. */
export function normalizePhone(v) {
  let d = String(v ?? '').replace(/[\s\-()]/g, '');
  if (/^\+91\d{10}$/.test(d)) d = d.slice(3);
  else if (/^91\d{10}$/.test(d)) d = d.slice(2);
  else if (/^0\d{10}$/.test(d)) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function passwordProblem(p) {
  if (!p || p.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Password must contain letters and numbers';
  return null;
}

export const isHttpUrl = (v) => {
  try {
    const u = new URL(v);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
};

// Country dial codes offered on the sign-up form. Keep in sync with server/src/validators.js
export const PHONE_RULES = {
  '+91': /^[6-9]\d{9}$/, '+1': /^\d{10}$/, '+44': /^\d{10}$/, '+971': /^\d{9}$/, '+65': /^\d{8}$/,
  '+61': /^\d{9}$/, '+60': /^\d{9,10}$/, '+94': /^\d{9}$/, '+966': /^\d{9}$/, '+49': /^\d{10,11}$/
};

export const ROLES = ['Student', 'Fresher', 'Working Professional', 'Client / Business Owner'];

/** Indian 10-digit number, or an international number written as +<code><number>. */
export function normalizeContactPhone(v) {
  const indian = normalizePhone(v);
  if (indian) return indian;
  const d = String(v ?? '').replace(/[\s\-()]/g, '');
  return /^\+(?!91)\d{8,14}$/.test(d) ? d : null;
}

export const COUNTRIES = [
  ['+91', 'India'], ['+1', 'USA / Canada'], ['+44', 'United Kingdom'], ['+971', 'UAE'], ['+65', 'Singapore'],
  ['+61', 'Australia'], ['+60', 'Malaysia'], ['+94', 'Sri Lanka'], ['+966', 'Saudi Arabia'], ['+49', 'Germany']
];
