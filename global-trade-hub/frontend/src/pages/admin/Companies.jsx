import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Spinner, EmptyState, StatusBadge, Alert } from '../../components/UI.jsx';

export default function AdminCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [msg, setMsg] = useState(null);

  const fetch = (status = '') => {
    setLoading(true);
    api.get('/admin/companies', { params: status ? { status } : {} })
      .then(r => setCompanies(r.data.companies))
      .catch(()=>{})
      .finally(()=>setLoading(false));
  };
  useEffect(() => { fetch(filter); }, [filter]);

  const verify = async (id, status) => {
    try {
      const res = await api.put(`/admin/companies/${id}/verify`, { status });
      setCompanies(cs => cs.map(c => c._id === id ? res.data.company : c));
      setMsg({ type: 'success', text: `Company ${status}.` });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Failed' }); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Company Management" subtitle="Verify exporters to allow product listings." />
      {msg && <Alert type={msg.type} message={msg.text} />}
      <div className="flex gap-2">
        {['', 'pending', 'verified', 'rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${filter === s ? 'bg-navy-900 text-white border-navy-900' : 'border-navy-900/15 bg-white text-navy-700 hover:border-navy-900/30'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>
      {loading ? <div className="flex justify-center py-12"><Spinner /></div>
        : companies.length === 0 ? <EmptyState icon="🏢" title="No companies found" />
        : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-navy-900/8 bg-navy-900/3">
                <tr>{['Company','Country','IEC','Owner','Status','Actions'].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-navy-700/60">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {companies.map(c => (
                  <tr key={c._id} className="hover:bg-navy-900/2">
                    <td className="px-4 py-3 font-medium text-navy-950">{c.companyName}</td>
                    <td className="px-4 py-3 text-navy-700/70">{c.country}</td>
                    <td className="px-4 py-3 text-navy-700/70 font-mono text-xs">{c.iecNumber || '—'}</td>
                    <td className="px-4 py-3 text-navy-700/70">{c.owner?.name}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.verificationStatus} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {c.verificationStatus !== 'verified' && <button onClick={() => verify(c._id, 'verified')} className="text-xs font-semibold text-emerald-600 hover:text-emerald-800">Verify</button>}
                        {c.verificationStatus !== 'rejected' && <button onClick={() => verify(c._id, 'rejected')} className="text-xs font-semibold text-red-500 hover:text-red-700">Reject</button>}
                        {c.verificationStatus !== 'pending' && <button onClick={() => verify(c._id, 'pending')} className="text-xs text-navy-700/50 hover:text-navy-950">Reset</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
    </div>
  );
}
