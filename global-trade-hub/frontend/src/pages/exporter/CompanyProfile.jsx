import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { Alert, Spinner, PageHeader, StatusBadge } from '../../components/UI.jsx';

const EMPTY = { companyName:'', description:'', country:'India', address:'', gstNumber:'', iecNumber:'', contactEmail:'', contactPhone:'', website:'', yearEstablished:'', exportCountries:'' };

export default function CompanyProfile() {
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const isNew = !company;

  useEffect(() => {
    api.get('/companies/me')
      .then(res => {
        const c = res.data.company;
        setCompany(c);
        setForm({ ...c, exportCountries: (c.exportCountries||[]).join(', '), yearEstablished: c.yearEstablished||'' });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setMsg(null); setSaving(true);
    try {
      const payload = { ...form, exportCountries: form.exportCountries.split(',').map(s => s.trim()).filter(Boolean) };
      const res = isNew ? await api.post('/companies', payload) : await api.put('/companies/me', payload);
      setCompany(res.data.company);
      setMsg({ type: 'success', text: isNew ? 'Company registered! Pending admin verification.' : 'Company profile updated.' });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Save failed' }); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader
        title="Company Profile"
        subtitle={isNew ? "Register your company to start listing products." : company.companyName}
        action={company && <StatusBadge status={company.verificationStatus} />}
      />
      {!isNew && company.verificationStatus === 'pending' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
          ⏳ Your company is pending admin verification. Products cannot be approved until then.
        </div>
      )}
      {msg && <Alert type={msg.type} message={msg.text} />}
      <form onSubmit={submit} className="card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Company name *</label><input className="input" name="companyName" value={form.companyName} onChange={handle} required /></div>
          <div><label className="label">Country *</label><input className="input" name="country" value={form.country} onChange={handle} required /></div>
          <div><label className="label">Year established</label><input className="input" type="number" name="yearEstablished" value={form.yearEstablished} onChange={handle} placeholder="2010" /></div>
          <div><label className="label">GST Number</label><input className="input" name="gstNumber" value={form.gstNumber} onChange={handle} /></div>
          <div><label className="label">IEC Number</label><input className="input" name="iecNumber" value={form.iecNumber} onChange={handle} /></div>
          <div><label className="label">Contact email *</label><input className="input" type="email" name="contactEmail" value={form.contactEmail} onChange={handle} required /></div>
          <div><label className="label">Contact phone</label><input className="input" name="contactPhone" value={form.contactPhone} onChange={handle} /></div>
          <div className="col-span-2"><label className="label">Website</label><input className="input" name="website" value={form.website} onChange={handle} placeholder="https://…" /></div>
          <div className="col-span-2"><label className="label">Address</label><input className="input" name="address" value={form.address} onChange={handle} /></div>
          <div className="col-span-2"><label className="label">Export countries (comma-separated)</label><input className="input" name="exportCountries" value={form.exportCountries} onChange={handle} placeholder="USA, UAE, Germany" /></div>
          <div className="col-span-2"><label className="label">Company description</label><textarea className="input min-h-[90px]" name="description" value={form.description} onChange={handle} /></div>
        </div>
        <button className="btn-primary w-full" disabled={saving}>{saving ? 'Saving…' : isNew ? 'Register company' : 'Save changes'}</button>
      </form>
    </div>
  );
}
