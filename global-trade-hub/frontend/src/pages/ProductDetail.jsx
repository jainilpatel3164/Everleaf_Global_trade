import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import { Spinner, StatusBadge, Alert } from '../components/UI.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfq, setRfq] = useState({ requestedQuantity: '', destinationCountry: '', targetPrice: '', message: '' });
  const [rfqLoading, setRfqLoading] = useState(false);
  const [rfqMsg, setRfqMsg] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data.product))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const submitRFQ = async (e) => {
    e.preventDefault();
    setRfqLoading(true);
    setRfqMsg(null);
    try {
      await api.post('/rfqs', { productId: id, ...rfq, requestedQuantity: Number(rfq.requestedQuantity) });
      setRfqMsg({ type: 'success', text: 'RFQ submitted! The exporter will respond shortly.' });
      setRfqOpen(false);
    } catch (err) {
      setRfqMsg({ type: 'error', text: err.response?.data?.message || 'Failed to submit RFQ' });
    } finally {
      setRfqLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;
  if (!product) return <p className="text-center py-20 text-navy-700/60">Product not found.</p>;

  const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
  const images = product.images?.length > 0 ? product.images : [];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link to="/products" className="text-sm text-navy-700/60 hover:text-navy-950">← Back to catalog</Link>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="flex h-72 items-center justify-center rounded-xl border border-navy-900/8 bg-navy-900/4 overflow-hidden">
            {images.length > 0 ? (
              <img src={`${baseUrl}${images[activeImg]}`} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-8xl opacity-15">📦</span>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`h-14 w-14 overflow-hidden rounded-lg border-2 ${i === activeImg ? 'border-gold-500' : 'border-transparent'}`}>
                  <img src={`${baseUrl}${img}`} className="h-full w-full object-cover" alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">{product.category}</p>
            <h1 className="font-display text-2xl font-bold text-navy-950">{product.name}</h1>
            {product.company && (
              <p className="mt-1 text-sm text-navy-700/60">
                by <span className="font-semibold text-navy-800">{product.company.companyName}</span> · {product.company.country}
                {product.company.verificationStatus === 'verified' && (
                  <span className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">✓ Verified</span>
                )}
              </p>
            )}
          </div>
          <div className="flex items-end gap-3">
            <p className="font-display text-4xl font-extrabold text-navy-950">{product.currency} {Number(product.price).toFixed(2)}</p>
            <p className="mb-1 text-sm text-navy-700/60">/ unit</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[['MOQ', `${product.moq} ${product.moqUnit||'units'}`],['Stock', `${product.stockQuantity||0} ${product.moqUnit||'units'}`],['Weight', `${product.weightPerUnitKg} kg/unit`],['HS Code', product.hsCode||'—']].map(([k,v]) => (
              <div key={k} className="rounded-lg bg-navy-900/4 px-3 py-2">
                <p className="text-xs text-navy-700/50">{k}</p>
                <p className="font-semibold text-navy-950">{v}</p>
              </div>
            ))}
          </div>
          {product.exportCountries?.length > 0 && (
            <div>
              <p className="text-xs text-navy-700/60 mb-1.5">Ships to</p>
              <div className="flex flex-wrap gap-1.5">
                {product.exportCountries.map((c) => <span key={c} className="rounded-full bg-navy-900/5 px-2.5 py-1 text-xs text-navy-800">{c}</span>)}
              </div>
            </div>
          )}
          {rfqMsg && <Alert type={rfqMsg.type} message={rfqMsg.text} />}
          {user?.role === 'importer' && <button onClick={() => setRfqOpen(true)} className="btn-gold w-full">Send Quotation Request (RFQ)</button>}
          {!user && <Link to="/register" className="btn-primary w-full block text-center">Sign up to send RFQ</Link>}
        </div>
      </div>
      <div className="card p-6">
        <h2 className="font-display text-lg font-semibold text-navy-950 mb-3">Product description</h2>
        <p className="text-sm leading-relaxed text-navy-700/80">{product.description}</p>
      </div>
      {rfqOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <div className="card w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-navy-950">Send RFQ for {product.name}</h3>
              <button onClick={() => setRfqOpen(false)} className="text-navy-700/40 hover:text-navy-950">✕</button>
            </div>
            <form onSubmit={submitRFQ} className="space-y-3">
              <div><label className="label">Quantity required</label><input className="input" type="number" min={product.moq} value={rfq.requestedQuantity} onChange={(e) => setRfq(r => ({...r, requestedQuantity: e.target.value}))} required placeholder={`Min ${product.moq} ${product.moqUnit}`} /></div>
              <div><label className="label">Destination country</label><input className="input" value={rfq.destinationCountry} onChange={(e) => setRfq(r => ({...r, destinationCountry: e.target.value}))} required placeholder="USA" /></div>
              <div><label className="label">Target price per unit (optional)</label><input className="input" type="number" value={rfq.targetPrice} onChange={(e) => setRfq(r => ({...r, targetPrice: e.target.value}))} placeholder={`${product.currency} ${product.price}`} /></div>
              <div><label className="label">Message to exporter</label><textarea className="input min-h-[80px]" value={rfq.message} onChange={(e) => setRfq(r => ({...r, message: e.target.value}))} placeholder="Describe your requirements, packaging preferences…" /></div>
              <button className="btn-gold w-full" type="submit" disabled={rfqLoading}>{rfqLoading ? 'Submitting…' : 'Submit RFQ'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
