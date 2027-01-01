import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, SITE_CONFIG } from '../api/client';
import Seo from '../components/Seo';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { isEmail, normalizeContactPhone } from '../utils/validators';

export default function QuotePage({ services }) {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const wanted = params.get('service');
  const preset = services.flatMap((s) => [{ slug: s.slug, title: s.title }, ...s.items]).find((t) => t.slug === wanted);

  const [form, setForm] = useState({ name: '', email: '', phone: '', service: preset?.title || '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ step: 'edit' });

  const value = (key) => form[key] || (user && key in user ? user[key] || '' : '');
  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    setErrors((p) => ({ ...p, [key]: '' }));
  };

  // Ready-made email, used when the server cannot send mail itself
  const draft = () => {
    const subject = `Quote request: ${form.service}`;
    const body = `Name: ${value('name')}\nEmail: ${value('email')}\nMobile: ${value('phone')}\nService: ${form.service}\n\n${form.message}`;
    const q = (v) => encodeURIComponent(v);
    return {
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE_CONFIG.email}&su=${q(subject)}&body=${q(body)}`,
      mailto: `mailto:${SITE_CONFIG.email}?subject=${q(subject)}&body=${q(body)}`
    };
  };

  const submit = async (e) => {
    e.preventDefault();
    const data = { ...form, name: value('name').trim(), email: value('email').trim(), phone: value('phone').trim() };
    const er = {};
    if (data.name.length < 2) er.name = 'Please enter your name.';
    if (!isEmail(data.email)) er.email = 'Please enter a valid email address.';
    if (!normalizeContactPhone(data.phone)) er.phone = 'Enter a 10-digit mobile number (or +countrycode number).';
    if (!data.service) er.service = 'Please choose a service.';
    setErrors(er);
    if (Object.keys(er).length) return;

    setState({ step: 'sending' });
    try {
      await api.requestQuote(data);
      setState({ step: 'sent' });
    } catch (err) {
      // 503 = mail not set up on the server, 502 = the mail provider refused
      if (err.status === 503 || err.status === 502) setState({ step: 'draft' });
      else setState({ step: 'edit', error: err.message });
    }
  };

  const input = (key, label, props) => (
    <div className="field">
      <label htmlFor={`q-${key}`}>{label}</label>
      <input id={`q-${key}`} value={value(key)} onChange={set(key)} {...props} />
      {errors[key] && <div className="field__error">{errors[key]}</div>}
    </div>
  );

  return (
    <div className="route-fade">
      <Seo title="Book a Quote | Pydinfinity Solutions LLP" description="Request a quote for IT, cybersecurity or digital marketing services from Pydinfinity Solutions LLP, Chennai." canonicalPath="/quote" />
      <section className="band band--soft auth-band">
        <div className="auth-card auth-card--wide">
          <h1>Book a Quote</h1>

          {state.step === 'sent' && (
            <div className="alert alert--success" role="status">
              Thank you! Your request has been emailed to our team. We will reply within one working day.
            </div>
          )}

          {state.step === 'draft' && (
            <div role="status">
              <p>One more step: send this request from your own email.</p>
              <div className="auth-actions">
                <Button variant="primary" href={draft().gmail} target="_blank" rel="noopener noreferrer">Open in Gmail</Button>
                <Button variant="secondary" href={draft().mailto}>Use mail app</Button>
              </div>
              <p className="auth-card__switch">
                <button type="button" className="link-btn" onClick={() => setState({ step: 'edit' })}>Edit my details</button>
              </p>
            </div>
          )}

          {(state.step === 'edit' || state.step === 'sending') && (
            <form className="form-grid" onSubmit={submit} noValidate>
              {input('name', 'Name', { autoComplete: 'name' })}
              {input('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {input('phone', 'Mobile Number', { type: 'tel', autoComplete: 'tel' })}
              <div className="field">
                <label htmlFor="q-service">Service</label>
                <select id="q-service" value={form.service} onChange={set('service')}>
                  <option value="">Choose a service</option>
                  {services.map((s) => (
                    <optgroup key={s.slug} label={s.title}>
                      <option value={s.title}>{s.title} (general)</option>
                      {s.items.map((t) => <option key={t.slug} value={t.title}>{t.title}</option>)}
                    </optgroup>
                  ))}
                </select>
                {errors.service && <div className="field__error">{errors.service}</div>}
              </div>
              <div className="field">
                <label htmlFor="q-message">What do you need? (optional)</label>
                <textarea id="q-message" rows={4} maxLength={2000} value={form.message} onChange={set('message')} />
              </div>
              <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
              {state.error && <div className="alert alert--error" role="alert">{state.error}</div>}
              <Button type="submit" variant="primary" disabled={state.step === 'sending'}>
                {state.step === 'sending' ? 'Sending...' : 'Send request'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
