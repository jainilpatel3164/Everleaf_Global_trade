import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Spinner, EmptyState, StatusBadge, Alert } from '../../components/UI.jsx';
import { Link } from 'react-router-dom';

export default function ImporterRFQs() {
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/rfqs/sent').then(r => setRfqs(r.data.rfqs)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await api.put(`/rfqs/${id}/status`, { status });
      setRfqs(rs => rs.map(r => r._id === id ? res.data.rfq : r));
      setMsg({ type: 'success', text: `RFQ marked as ${status}.` });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Update failed' }); }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <PageHeader title="My RFQs" subtitle="Quotation requests you have sent to exporters." action={<Link to="/products" className="btn-outline">Browse products</Link>} />
      {msg && <Alert type={msg.type} message={msg.text} />}
      {rfqs.length === 0 ? <EmptyState icon="📋" title="No RFQs yet" desc="Browse products and send your first quotation request." />
        : (
          <div className="space-y-4">
            {rfqs.map(rfq => (
              <div key={rfq._id} className="card p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display font-semibold text-navy-950">{rfq.product?.name}</p>
                    <p className="text-xs text-navy-700/60 mt-0.5">
                      Supplier: <span className="font-semibold">{rfq.company?.companyName}</span> · {rfq.company?.country}
                    </p>
                    <p className="mt-2 text-sm text-navy-700/70">
                      Qty: <strong>{rfq.requestedQuantity}</strong> · To: {rfq.destinationCountry}
                      {rfq.targetPrice && ` · Target: ${rfq.targetPrice}`}
                    </p>
                    {rfq.message && <p className="mt-1 text-xs text-navy-700/50 italic">"{rfq.message}"</p>}
                  </div>
                  <StatusBadge status={rfq.status} />
                </div>
                {rfq.quotation && (
                  <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-xs space-y-1">
                    <p className="font-semibold text-blue-700">Exporter's Quotation</p>
                    <p>Price: {rfq.quotation.currency} {rfq.quotation.unitPrice}/unit · Qty: {rfq.quotation.quantity} · Lead: {rfq.quotation.leadTimeDays} days</p>
                    {rfq.quotation.terms && <p>Terms: {rfq.quotation.terms}</p>}
                    {rfq.quotation.validUntil && <p>Valid until: {new Date(rfq.quotation.validUntil).toLocaleDateString()}</p>}
                    {rfq.status === 'quoted' && (
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => updateStatus(rfq._id, 'accepted')} className="btn-gold !py-1 !px-3 text-xs">Accept</button>
                        <button onClick={() => updateStatus(rfq._id, 'declined')} className="btn-outline !py-1 !px-3 text-xs">Decline</button>
                      </div>
                    )}
                  </div>
                )}
                <p className="text-xs text-navy-700/40">{new Date(rfq.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )
      }
    </div>
  );
}
