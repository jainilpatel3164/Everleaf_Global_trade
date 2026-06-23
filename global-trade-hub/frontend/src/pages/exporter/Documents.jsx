import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Spinner, EmptyState, Alert } from '../../components/UI.jsx';

const DOC_TYPES = ['invoice','packing_list','certificate','export_document','other'];

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [docType, setDocType] = useState('invoice');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/documents/mine').then(r => setDocs(r.data.documents)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  const upload = async e => {
    e.preventDefault(); if (!file || !title) return;
    setUploading(true); setMsg(null);
    const fd = new FormData();
    fd.append('file', file); fd.append('title', title); fd.append('docType', docType);
    try {
      const res = await api.post('/documents', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setDocs(d => [res.data.document, ...d]);
      setTitle(''); setFile(null); setDocType('invoice');
      setMsg({ type: 'success', text: 'Document uploaded.' });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Upload failed' }); }
    finally { setUploading(false); }
  };

  const deleteDoc = async id => {
    if (!confirm('Delete this document?')) return;
    await api.delete(`/documents/${id}`);
    setDocs(d => d.filter(doc => doc._id !== id));
  };

  const baseUrl = import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:5000';

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="Documents" subtitle="Invoices, packing lists, certificates, and export documents." />
      {msg && <Alert type={msg.type} message={msg.text} />}
      <form onSubmit={upload} className="card p-5 space-y-3">
        <h3 className="font-display font-semibold text-navy-950">Upload document</h3>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Title *</label><input className="input" value={title} onChange={e=>setTitle(e.target.value)} required placeholder="e.g. Commercial Invoice #001" /></div>
          <div><label className="label">Document type</label>
            <select className="input" value={docType} onChange={e=>setDocType(e.target.value)}>
              {DOC_TYPES.map(t=><option key={t} value={t}>{t.replace('_',' ')}</option>)}
            </select>
          </div>
        </div>
        <div><label className="label">File (PDF, image, doc)</label><input className="input" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx" onChange={e=>setFile(e.target.files[0])} required /></div>
        <button className="btn-primary" disabled={uploading}>{uploading ? 'Uploading…' : 'Upload document'}</button>
      </form>
      {loading ? <div className="flex justify-center py-8"><Spinner /></div>
        : docs.length === 0 ? <EmptyState icon="📄" title="No documents" desc="Upload your first trade document." />
        : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-navy-900/8 bg-navy-900/3">
                <tr>{['Title','Type','Size','Date',''].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-navy-700/60">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {docs.map(doc => (
                  <tr key={doc._id} className="hover:bg-navy-900/2">
                    <td className="px-4 py-3 font-medium text-navy-950">{doc.title}</td>
                    <td className="px-4 py-3 text-navy-700/60 capitalize">{doc.docType.replace('_',' ')}</td>
                    <td className="px-4 py-3 text-navy-700/60">{doc.fileSizeKb} KB</td>
                    <td className="px-4 py-3 text-navy-700/60">{new Date(doc.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <a href={`${baseUrl}${doc.fileUrl}`} target="_blank" rel="noopener noreferrer" className="text-xs text-navy-700/60 hover:text-navy-950">View</a>
                        <button onClick={() => deleteDoc(doc._id)} className="text-xs text-red-500 hover:text-red-700">Delete</button>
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
