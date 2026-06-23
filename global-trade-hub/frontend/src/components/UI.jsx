import React from 'react';

export function StatCard({ label, value, sub, accent = false }) {
  return (
    <div className={`card p-5 ${accent ? 'border-gold-400/40 bg-navy-950 text-white' : ''}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? 'text-gold-400/70' : 'text-navy-700/60'}`}>
        {label}
      </p>
      <p className={`mt-1 font-display text-3xl font-bold ${accent ? 'text-gold-400' : 'text-navy-950'}`}>
        {value}
      </p>
      {sub && <p className={`mt-0.5 text-xs ${accent ? 'text-white/50' : 'text-navy-700/50'}`}>{sub}</p>}
    </div>
  );
}

const STATUS_STYLES = {
  // company & product verification
  pending:  'bg-amber-50 text-amber-700 border border-amber-200',
  verified: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  approved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  rejected: 'bg-red-50 text-red-700 border border-red-200',
  // RFQ
  quoted:   'bg-blue-50 text-blue-700 border border-blue-200',
  accepted: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  declined: 'bg-red-50 text-red-700 border border-red-200',
  closed:   'bg-slate-100 text-slate-600 border border-slate-200',
};

export function StatusBadge({ status }) {
  const cls = STATUS_STYLES[status] || 'bg-slate-100 text-slate-600';
  return (
    <span className={`badge capitalize ${cls}`}>{status}</span>
  );
}

export function EmptyState({ icon = '📭', title, desc }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <span className="mb-3 text-4xl">{icon}</span>
      <h3 className="font-display text-lg font-semibold text-navy-900">{title}</h3>
      {desc && <p className="mt-1 max-w-xs text-sm text-navy-700/60">{desc}</p>}
    </div>
  );
}

export function Spinner({ className = 'h-8 w-8' }) {
  return (
    <div className={`animate-spin rounded-full border-2 border-navy-900/10 border-t-gold-500 ${className}`} />
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-950">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-navy-700/60">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function Alert({ type = 'error', message }) {
  if (!message) return null;
  const styles = {
    error: 'bg-red-50 text-red-700 border-red-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200',
  };
  return (
    <div className={`rounded-lg border px-4 py-3 text-sm ${styles[type]}`}>
      {message}
    </div>
  );
}
