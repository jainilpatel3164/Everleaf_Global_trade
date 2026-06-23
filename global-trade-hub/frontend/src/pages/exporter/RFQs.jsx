import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Alert, Spinner, EmptyState, StatusBadge } from '../../components/UI.jsx';

export default function ExporterRFQs() {
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const [quote, setQuote] = useState({ unitPrice:'', currency:'USD', quantity:'', leadTimeDays:'', validUntil:'', terms:'' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/rfqs/received').then(r => setRfqs(r.data.rfqs)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  const handleQuote = e => setQuote(q => ({ ...q, [e.target.name]: e.target.value }));

  const submitQuote = async e => {
    e.preventDefault(); setSaving(true); setMsg(null);
    try {
      const res = await api.put(`/rfqs/${active._id}/quote`, { ...quote, unitPrice: Number(quote.unitPrice), quantity: Number(quote.quantity) });
      setRfqs(rs => rs.map(r => r._id === active._id ? res.data.rfq : r));
      setMsg({ type: 'success', text: 'Quotation sent to importer.' });
      setActive(null);
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Failed' }); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <PageHeader title="RFQ Inbox" subtitle="Quotation requests from importers." />
      {msg && <Alert type={msg.type} message={msg.text} />}
      {rfqs.length === 0 ? <EmptyState icon="📭" title="No inquiries yet" desc="When importers send RFQs for your products, they'll appear here." />
        : (
          <div className="space-y-4">
            {rfqs.map(rfq => (
              <div key={rfq._id} className="card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display font-semibold text-navy-950">{rfq.product?.name}</p>
                    <p className="text-xs text-navy-700/60 mt-0.5">
                      From: <span className="font-semibold">{rfq.importer?.name}</span> ({rfq.importer?.country}) · {rfq.destinationCountry}
                    </p>
                    <p className="mt-2 text-sm text-navy-700/70">Qty: <strong>{rfq.requestedQuantity}</strong> · Target: {rfq.targetPrice ? `${rfq.targetPrice}` : 'Not specified'}</p>
                    {rfq.message && <p className="mt-1 text-xs text-navy-700/60 italic">"{rfq.message}"</p>}
                  </div>
                  <StatusBadge status={rfq.status} />
                </div>
                {rfq.quotation && (
                  <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs space-y-1">
                    <p className="font-semibold text-emerald-700">Your Quotation</p>
                    <p>Price: {rfq.quotation.currency} {rfq.quotation.unitPrice}/unit · Qty: {rfq.quotation.quantity} · Lead time: {rfq.quotation.leadTimeDays} days</p>
                    {rfq.quotation.terms && <p>Terms: {rfq.quotation.terms}</p>}
                  </div>
                )}
                {rfq.status === 'pending' && (
                  <button onClick={() => { setActive(rfq); setQuote({ unitPrice:'', currency:'USD', quantity: rfq.requestedQuantity, leadTimeDays:'', validUntil:'', terms:'' }); }} className="btn-gold mt-3 text-xs !py-1.5">
                    Respond with Quotation
                  </button>
                )}
              </div>
            ))}
          </div>
        )
      }
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <div className="card w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-navy-950">Send Quotation</h3>
              <button onClick={() => setActive(null)} className="text-navy-700/40">✕</button>
            </div>
            <p className="text-xs text-navy-700/60">For: <strong>{active.product?.name}</strong> · Requested: {active.requestedQuantity} units</p>
            <form onSubmit={submitQuote} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Unit price *</label><input className="input" type="number" name="unitPrice" value={quote.unitPrice} onChange={handleQuote} required /></div>
                <div><label className="label">Currency</label>
                  <select className="input" name="currency" value={quote.currency} onChange={handleQuote}>
                    {['USD','EUR','INR','AED'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label className="label">Quantity</label><input className="input" type="number" name="quantity" value={quote.quantity} onChange={handleQuote} required /></div>
                <div><label className="label">Lead time (days)</label><input className="input" type="number" name="leadTimeDays" value={quote.leadTimeDays} onChange={handleQuote} /></div>
                <div className="col-span-2"><label className="label">Valid until</label><input className="input" type="date" name="validUntil" value={quote.validUntil} onChange={handleQuote} /></div>
              </div>
              <div><label className="label">Terms & notes</label><textarea className="input" name="terms" value={quote.terms} onChange={handleQuote} /></div>
              <button className="btn-gold w-full" disabled={saving}>{saving ? 'Sending…' : 'Send quotation'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
