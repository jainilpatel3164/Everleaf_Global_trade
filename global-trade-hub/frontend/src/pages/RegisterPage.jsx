import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Alert } from '../components/UI.jsx';

const ROLE_REDIRECT = { exporter: '/exporter', importer: '/importer' };

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'importer', phone: '', country: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const user = await register(form);
      navigate(ROLE_REDIRECT[user.role] || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-10">
      <div className="w-full max-w-md">
        <h1 className="font-display text-2xl font-bold text-navy-950">Create your account</h1>
        <p className="mt-1 text-sm text-navy-700/60">Join Global Trade Hub as an exporter or importer.</p>

        {/* Role selector */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {['exporter', 'importer'].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setForm((f) => ({ ...f, role }))}
              className={`rounded-xl border-2 p-4 text-left transition ${
                form.role === role
                  ? 'border-gold-500 bg-gold-400/8'
                  : 'border-navy-900/10 hover:border-navy-900/20'
              }`}
            >
              <p className="text-xl mb-1">{role === 'exporter' ? '🚀' : '🌍'}</p>
              <p className="font-display font-semibold text-navy-950 capitalize">{role}</p>
              <p className="text-xs text-navy-700/60 mt-0.5">
                {role === 'exporter' ? 'Sell products internationally' : 'Source from Indian exporters'}
              </p>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Full name</label>
              <input className="input" name="name" value={form.name} onChange={handle} required placeholder="Rajesh Mehta" />
            </div>
            <div>
              <label className="label">Phone</label>
              <input className="input" name="phone" value={form.phone} onChange={handle} placeholder="+91-9876543210" />
            </div>
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" name="email" type="email" value={form.email} onChange={handle} required placeholder="you@company.com" />
          </div>
          <div>
            <label className="label">Country</label>
            <input className="input" name="country" value={form.country} onChange={handle} placeholder="India" />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" name="password" type="password" value={form.password} onChange={handle} required placeholder="Min. 6 characters" />
          </div>
          <Alert type="error" message={error} />
          <button className="btn-primary w-full" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-navy-700/60">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-navy-950 underline-offset-2 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
