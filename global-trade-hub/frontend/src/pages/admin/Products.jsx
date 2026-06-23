import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Spinner, EmptyState, StatusBadge, Alert } from '../../components/UI.jsx';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get('/admin/products', { params: filter ? { status: filter } : {} })
      .then(r => setProducts(r.data.products))
      .catch(()=>{})
      .finally(()=>setLoading(false));
  }, [filter]);

  const approve = async (id, status) => {
    try {
      const res = await api.put(`/admin/products/${id}/approve`, { status });
      setProducts(ps => ps.map(p => p._id === id ? res.data.product : p));
      setMsg({ type: 'success', text: `Product ${status}.` });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Failed' }); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Product Approvals" subtitle="Approve products for the public catalog." />
      {msg && <Alert type={msg.type} message={msg.text} />}
      <div className="flex gap-2">
        {['', 'pending', 'approved', 'rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${filter === s ? 'bg-navy-900 text-white border-navy-900' : 'border-navy-900/15 bg-white text-navy-700'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>
      {loading ? <div className="flex justify-center py-12"><Spinner /></div>
        : products.length === 0 ? <EmptyState icon="📦" title="No products" />
        : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-navy-900/8 bg-navy-900/3">
                <tr>{['Product','Company','Category','Price','Status','Actions'].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-navy-700/60">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-navy-900/2">
                    <td className="px-4 py-3 font-medium text-navy-950 max-w-[160px] truncate">{p.name}</td>
                    <td className="px-4 py-3 text-navy-700/70">{p.company?.companyName}</td>
                    <td className="px-4 py-3 text-navy-700/70">{p.category}</td>
                    <td className="px-4 py-3 font-semibold text-navy-950">{p.currency} {Number(p.price).toFixed(2)}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.approvalStatus} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {p.approvalStatus !== 'approved' && <button onClick={() => approve(p._id, 'approved')} className="text-xs font-semibold text-emerald-600 hover:text-emerald-800">Approve</button>}
                        {p.approvalStatus !== 'rejected' && <button onClick={() => approve(p._id, 'rejected')} className="text-xs font-semibold text-red-500 hover:text-red-700">Reject</button>}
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
