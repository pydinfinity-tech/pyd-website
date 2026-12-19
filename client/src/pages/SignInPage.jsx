import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { COUNTRIES, PHONE_RULES, ROLES, isEmail, passwordProblem } from '../utils/validators';
import Seo from '../components/Seo';
import Button from '../components/Button';
import PasswordField from '../components/PasswordField';
import GoogleSignInButton from '../components/GoogleSignInButton';

const EMPTY = { name: '', email: '', country_code: '+91', phone: '', password: '', confirm_password: '', role: '' };

/** One component for both /signin and /signup. */
export default function SignInPage({ mode = 'login' }) {
  const { user, ready, googleId, acceptAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/careers';
  const isRegister = mode === 'register';

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) navigate(redirectTo, { replace: true });
  }, [ready, user, navigate, redirectTo]);

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setMessage('');
  };

  useEffect(reset, [mode]);

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!isEmail(form.email)) er.email = 'Please enter a valid email address.';
    if (!isRegister) {
      if (!form.password) er.password = 'Enter your password.';
      return er;
    }
    if (form.name.trim().length < 2) er.name = 'Please enter your full name.';
    const phone = form.phone.replace(/[\s\-()]/g, '');
    if (!PHONE_RULES[form.country_code].test(phone)) {
      er.phone = form.country_code === '+91' ? 'Enter a valid 10-digit mobile number.' : 'Enter a valid mobile number for this country.';
    }
    const pw = passwordProblem(form.password);
    if (pw) er.password = pw;
    if (!form.confirm_password) er.confirm_password = 'Please re-enter your password.';
    else if (form.confirm_password !== form.password) er.confirm_password = 'Passwords do not match.';
    if (!form.role) er.role = 'Please select your role.';
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    setBusy(true);
    try {
      const res = isRegister
        ? await api.register({ ...form, name: form.name.trim(), email: form.email.trim() })
        : await api.login({ email: form.email.trim(), password: form.password });
      acceptAuth(res);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleCredential = async (credential) => {
    setMessage('');
    setBusy(true);
    try {
      acceptAuth(await api.googleLogin(credential));
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setMessage(err.message || 'Google sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const field = (key, label, props) => (
    <div className="field">
      <label htmlFor={`auth-${key}`}>{label}</label>
      <input id={`auth-${key}`} value={form[key]} onChange={set(key)} {...props} />
      {errors[key] && <div className="field__error">{errors[key]}</div>}
    </div>
  );

  return (
    <div className="route-fade">
      <Seo
        title={`${isRegister ? 'Sign Up' : 'Sign In'} | Pydinfinity Solutions LLP`}
        description="Sign in or sign up with Pydinfinity Solutions LLP to apply for careers and track your applications."
        canonicalPath={isRegister ? '/signup' : '/signin'}
      />

      <section className="band band--soft auth-band">
        <div className={`auth-card${isRegister ? ' auth-card--wide' : ''}`}>
          <h1>{isRegister ? 'Sign up' : 'Sign in'}</h1>
          <p className="auth-card__sub">
            {location.state?.prompt ||
              (isRegister ? 'Create your account to apply for open roles.' : 'Sign in to apply for jobs and track your applications.')}
          </p>

          <GoogleSignInButton clientId={googleId} onCredential={handleGoogleCredential} />

          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            {isRegister && field('name', 'Full Name', { type: 'text', placeholder: 'Your full name', autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', placeholder: 'you@gmail.com', autoComplete: 'email' })}

            {isRegister && (
              <div className="field">
                <label htmlFor="auth-phone">Mobile Number</label>
                <div className="phone-row">
                  <select aria-label="Country code" value={form.country_code} onChange={set('country_code')}>
                    {COUNTRIES.map(([code, name]) => (
                      <option key={code} value={code}>{`${code} ${name}`}</option>
                    ))}
                  </select>
                  <input
                    id="auth-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Mobile number"
                    autoComplete="tel-national"
                    value={form.phone}
                    onChange={set('phone')}
                  />
                </div>
                {errors.phone && <div className="field__error">{errors.phone}</div>}
              </div>
            )}

            <PasswordField
              id="auth-password"
              label="Password"
              value={form.password}
              onChange={set('password')}
              error={errors.password}
              placeholder={isRegister ? 'At least 8 characters, letters & numbers' : 'Your password'}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />

            {isRegister && (
              <>
                <PasswordField
                  id="auth-confirm"
                  label="Confirm Password"
                  value={form.confirm_password}
                  onChange={set('confirm_password')}
                  error={errors.confirm_password}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                />
                <div className="field">
                  <label htmlFor="auth-role">Role</label>
                  <select id="auth-role" value={form.role} onChange={set('role')}>
                    <option value="">Select your role</option>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                  {errors.role && <div className="field__error">{errors.role}</div>}
                </div>
              </>
            )}

            {message && <div className="alert alert--error" role="alert">{message}</div>}

            <div className="auth-actions">
              <Button type="submit" variant="primary" disabled={busy}>{busy ? 'Please wait...' : 'Submit'}</Button>
              <Button type="button" variant="secondary" onClick={reset} disabled={busy}>Reset</Button>
            </div>
          </form>

          <p className="auth-card__switch">
            {isRegister ? 'Already have an account? ' : 'New here? '}
            <Link to={isRegister ? '/signin' : '/signup'} state={{ from: location.state?.from }}>
              {isRegister ? 'Sign in' : 'Sign up'}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
