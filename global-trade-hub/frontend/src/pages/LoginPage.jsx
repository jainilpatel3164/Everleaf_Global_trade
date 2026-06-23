import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { RouteMark } from '../components/RouteMotif.jsx';
import { Alert } from '../components/UI.jsx';

const DEMOS = [
  { label: 'Admin', email: 'admin@globaltradehub.com', password: 'Admin@123' },
  { label: 'Exporter', email: 'exporter@globaltradehub.com', password: 'Exporter@123' },
  { label: 'Importer', email: 'importer@globaltradehub.com', password: 'Importer@123' },
];

const ROLE_REDIRECT = { exporter: '/exporter', importer: '/importer', admin: '/admin' };

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(ROLE_REDIRECT[user.role] || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demo) => setForm({ email: demo.email, password: demo.password });

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-2">
          <RouteMark className="h-7 w-7" />
          <span className="font-display text-lg font-bold text-navy-950">Global Trade Hub</span>
        </div>

        <h1 className="font-display text-2xl font-bold text-navy-950">Welcome back</h1>
        <p className="mt-1 text-sm text-navy-700/60">Log in to your trade account.</p>

        {/* Demo credentials */}
        <div className="mt-5 rounded-xl border border-gold-400/40 bg-gold-400/8 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gold-600">
            Demo accounts — click to fill
          </p>
          <div className="flex gap-2">
            {DEMOS.map((d) => (
              <button
                key={d.label}
                onClick={() => fillDemo(d)}
                type="button"
                className="flex-1 rounded-md border border-gold-400/40 bg-white py-1.5 text-xs font-semibold text-navy-900 hover:bg-gold-400/10 transition"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input" name="email" type="email" value={form.email} onChange={handle} required placeholder="you@company.com" />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" name="password" type="password" value={form.password} onChange={handle} required placeholder="••••••••" />
          </div>
          <Alert type="error" message={error} />
          <button className="btn-primary w-full" type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-navy-700/60">
          New here?{' '}
          <Link to="/register" className="font-semibold text-navy-950 underline-offset-2 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
