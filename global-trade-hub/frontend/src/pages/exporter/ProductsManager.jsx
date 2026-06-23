import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Alert, Spinner, EmptyState, StatusBadge } from '../../components/UI.jsx';

const EMPTY_FORM = { name:'', category:'', description:'', moq:'', moqUnit:'units', price:'', currency:'USD', weightPerUnitKg:'1', stockQuantity:'', hsCode:'', exportCountries:'', exportAvailability:true };

export default function ProductsManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  const fetchProducts = () => api.get('/products/mine').then(r => setProducts(r.data.products)).catch(()=>{}).finally(()=>setLoading(false));

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setMsg(null); setOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ ...p, exportCountries: (p.exportCountries||[]).join(', ') });
    setMsg(null); setOpen(true);
  };

  const handle = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [e.target.name]: val }));
  };

  const submit = async e => {
    e.preventDefault(); setMsg(null); setSaving(true);
    try {
      const payload = { ...form, exportCountries: JSON.stringify(form.exportCountries.split(',').map(s=>s.trim()).filter(Boolean)) };
      if (editing) {
        const res = await api.put(`/products/${editing._id}`, payload);
        setProducts(ps => ps.map(p => p._id === editing._id ? res.data.product : p));
      } else {
        const res = await api.post('/products', payload);
        setProducts(ps => [res.data.product, ...ps]);
      }
      setMsg({ type: 'success', text: editing ? 'Product updated.' : 'Product added — pending admin approval.' });
      setOpen(false);
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Save failed' }); }
    finally { setSaving(false); }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    setProducts(ps => ps.filter(p => p._id !== id));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="My Products" subtitle={`${products.length} product${products.length !== 1 ? 's' : ''} listed`} action={<button onClick={openAdd} className="btn-gold">+ Add product</button>} />
      {msg && !open && <Alert type={msg.type} message={msg.text} />}
      {loading ? <div className="flex justify-center py-12"><Spinner /></div>
        : products.length === 0 ? <EmptyState icon="📦" title="No products yet" desc="Add your first export product to get started." />
        : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-navy-900/8 bg-navy-900/3">
                <tr>{['Product','Category','Price','MOQ','Stock','Status',''].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-navy-700/60">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-navy-900/2">
                    <td className="px-4 py-3 font-medium text-navy-950 max-w-[180px] truncate">{p.name}</td>
                    <td className="px-4 py-3 text-navy-700/70">{p.category}</td>
                    <td className="px-4 py-3 font-semibold text-navy-950">{p.currency} {Number(p.price).toFixed(2)}</td>
                    <td className="px-4 py-3 text-navy-700/70">{p.moq} {p.moqUnit}</td>
                    <td className="px-4 py-3 text-navy-700/70">{p.stockQuantity}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.approvalStatus} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)} className="text-xs text-navy-700/60 hover:text-navy-950">Edit</button>
                        <button onClick={() => deleteProduct(p._id)} className="text-xs text-red-500 hover:text-red-700">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 overflow-y-auto">
          <div className="card w-full max-w-xl p-6 space-y-4 my-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-navy-950">{editing ? 'Edit product' : 'Add new product'}</h3>
              <button onClick={() => setOpen(false)} className="text-navy-700/40 hover:text-navy-950">✕</button>
            </div>
            {msg && <Alert type={msg.type} message={msg.text} />}
            <form onSubmit={submit} className="space-y-3">
              <div><label className="label">Product name *</label><input className="input" name="name" value={form.name} onChange={handle} required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Category</label><input className="input" name="category" value={form.category} onChange={handle} /></div>
                <div><label className="label">HS Code</label><input className="input" name="hsCode" value={form.hsCode} onChange={handle} /></div>
                <div><label className="label">Price *</label><input className="input" type="number" name="price" value={form.price} onChange={handle} required /></div>
                <div><label className="label">Currency</label>
                  <select className="input" name="currency" value={form.currency} onChange={handle}>
                    {['USD','EUR','INR','AED','GBP'].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label className="label">MOQ *</label><input className="input" type="number" name="moq" value={form.moq} onChange={handle} required /></div>
                <div><label className="label">MOQ unit</label><input className="input" name="moqUnit" value={form.moqUnit} onChange={handle} /></div>
                <div><label className="label">Stock quantity</label><input className="input" type="number" name="stockQuantity" value={form.stockQuantity} onChange={handle} /></div>
                <div><label className="label">Weight per unit (kg)</label><input className="input" type="number" name="weightPerUnitKg" value={form.weightPerUnitKg} onChange={handle} /></div>
              </div>
              <div><label className="label">Export countries (comma-separated)</label><input className="input" name="exportCountries" value={form.exportCountries} onChange={handle} placeholder="USA, UAE, Germany" /></div>
              <div><label className="label">Description *</label><textarea className="input min-h-[90px]" name="description" value={form.description} onChange={handle} required /></div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="exportAvailability" checked={form.exportAvailability} onChange={handle} />
                <span>Available for export</span>
              </label>
              <button className="btn-primary w-full" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add product'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
