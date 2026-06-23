import React, { useState } from 'react';
import api from '../api/axios.js';
import { Alert, PageHeader } from '../components/UI.jsx';

function AiDescriptionTool() {
  const [form, setForm] = useState({ productName: '', category: '', keyFeatures: '', targetMarket: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { const res = await api.post('/tools/ai-description', form); setResult(res.data.description); }
    catch (err) { setError(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };
  return (
    <div className="card p-6 space-y-4">
      <div><h2 className="font-display text-lg font-semibold text-navy-950">🤖 AI Product Description Generator</h2>
        <p className="text-xs text-navy-700/60 mt-0.5">Generate a professional export-ready product description instantly.</p>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <div><label className="label">Product name *</label><input className="input" name="productName" value={form.productName} onChange={handle} required placeholder="e.g. Organic Turmeric Powder" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Category</label><input className="input" name="category" value={form.category} onChange={handle} placeholder="Spices & Agro" /></div>
          <div><label className="label">Target market</label><input className="input" name="targetMarket" value={form.targetMarket} onChange={handle} placeholder="UAE, Europe" /></div>
        </div>
        <div><label className="label">Key features</label><input className="input" name="keyFeatures" value={form.keyFeatures} onChange={handle} placeholder="Organic certified, 5% curcumin content" /></div>
        <Alert type="error" message={error} />
        <button className="btn-gold w-full" disabled={loading}>{loading ? 'Generating…' : 'Generate description'}</button>
      </form>
      {result && (
        <div className="rounded-xl bg-navy-900/4 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-700/50">Generated Description</p>
          <p className="text-sm leading-relaxed text-navy-800">{result}</p>
          <button onClick={() => { navigator.clipboard.writeText(result); }} className="mt-2 text-xs text-gold-600 hover:underline">Copy to clipboard</button>
        </div>
      )}
    </div>
  );
}

function CurrencyTool() {
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const CURRENCIES = ['USD', 'EUR', 'INR', 'AED', 'GBP', 'CNY'];
  const convert = async () => {
    setLoading(true);
    try { const res = await api.get(`/tools/currency?amount=${amount}&from=${from}&to=${to}`); setResult(res.data); }
    catch {}
    finally { setLoading(false); }
  };
  return (
    <div className="card p-6 space-y-4">
      <div><h2 className="font-display text-lg font-semibold text-navy-950">💱 Currency Converter</h2>
        <p className="text-xs text-navy-700/60 mt-0.5">Reference rates across major trade currencies.</p>
      </div>
      <div className="flex gap-3 items-end">
        <div className="flex-1"><label className="label">Amount</label><input className="input" type="number" value={amount} onChange={e => setAmount(e.target.value)} /></div>
        <div><label className="label">From</label>
          <select className="input" value={from} onChange={e => setFrom(e.target.value)}>
            {CURRENCIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="pb-2.5 text-navy-700/40 text-lg">→</div>
        <div><label className="label">To</label>
          <select className="input" value={to} onChange={e => setTo(e.target.value)}>
            {CURRENCIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button className="btn-primary" onClick={convert} disabled={loading}>Convert</button>
      </div>
      {result && (
        <div className="rounded-xl bg-navy-950 p-4 text-center">
          <p className="text-white/60 text-sm">{result.amount} {result.from} =</p>
          <p className="font-display text-3xl font-bold text-gold-400">{Number(result.result).toLocaleString()} {result.to}</p>
        </div>
      )}
    </div>
  );
}

function ShippingTool() {
  const [form, setForm] = useState({ destinationCountry: '', weightKg: '', mode: 'sea' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const calculate = async (e) => {
    e.preventDefault(); setLoading(true);
    try { const res = await api.post('/tools/shipping', { ...form, weightKg: Number(form.weightKg) }); setResult(res.data); }
    catch {}
    finally { setLoading(false); }
  };
  return (
    <div className="card p-6 space-y-4">
      <div><h2 className="font-display text-lg font-semibold text-navy-950">🚢 Shipping Cost Estimator</h2>
        <p className="text-xs text-navy-700/60 mt-0.5">Estimate freight charges by country, weight, and shipping mode.</p>
      </div>
      <form onSubmit={calculate} className="space-y-3">
        <div><label className="label">Destination country</label><input className="input" name="destinationCountry" value={form.destinationCountry} onChange={handle} required placeholder="USA, UAE, Germany…" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Total weight (kg)</label><input className="input" type="number" name="weightKg" value={form.weightKg} onChange={handle} required placeholder="50" /></div>
          <div><label className="label">Shipping mode</label>
            <select className="input" name="mode" value={form.mode} onChange={handle}>
              <option value="sea">🚢 Sea freight</option>
              <option value="air">✈️ Air freight</option>
              <option value="courier">📦 Courier</option>
            </select>
          </div>
        </div>
        <button className="btn-primary w-full" type="submit" disabled={loading}>{loading ? 'Calculating…' : 'Estimate shipping'}</button>
      </form>
      {result && (
        <div className="rounded-xl border border-navy-900/8 bg-navy-900/4 p-4 space-y-2">
          <div className="flex justify-between"><span className="text-xs text-navy-700/60">Route zone</span><span className="text-xs font-semibold text-navy-950">{result.zoneLabel}</span></div>
          <div className="flex justify-between"><span className="text-xs text-navy-700/60">Mode</span><span className="text-xs font-semibold capitalize text-navy-950">{result.mode}</span></div>
          <div className="flex justify-between"><span className="text-xs text-navy-700/60">Transit time</span><span className="text-xs font-semibold text-navy-950">{result.transitDays}</span></div>
          <div className="flex justify-between border-t border-navy-900/8 pt-2">
            <span className="text-sm font-semibold text-navy-900">Estimated cost</span>
            <span className="font-display text-lg font-bold text-navy-950">USD {result.estimatedCostUsd}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TradeTools() {
  return (
    <div className="space-y-6">
      <PageHeader title="Trade Tools" subtitle="Free tools to help you export smarter." />
      <div className="grid gap-6 lg:grid-cols-2">
        <AiDescriptionTool />
        <div className="space-y-6">
          <CurrencyTool />
          <ShippingTool />
        </div>
      </div>
    </div>
  );
}
