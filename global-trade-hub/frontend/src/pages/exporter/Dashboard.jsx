import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { StatCard, EmptyState, Spinner, PageHeader } from '../../components/UI.jsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function ExporterDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/exporter')
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Exporter Dashboard"
        subtitle="Your trade activity at a glance."
        action={<Link to="/exporter/products" className="btn-gold">+ Add product</Link>}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Products Listed" value={data?.productsListed ?? 0} />
        <StatCard label="Total Inquiries" value={data?.totalInquiries ?? 0} />
        <StatCard label="Orders Accepted" value={data?.ordersReceived ?? 0} />
        <StatCard label="Revenue (USD)" value={`$${(data?.revenue ?? 0).toLocaleString()}`} accent />
      </div>

      {data?.mostViewedProducts?.length > 0 && (
        <div className="card p-6">
          <h2 className="font-display font-semibold text-navy-950 mb-4">Most viewed products</h2>
          <div className="space-y-2">
            {data.mostViewedProducts.map(p => (
              <div key={p._id} className="flex items-center justify-between py-1.5 border-b border-navy-900/5 last:border-0">
                <span className="text-sm text-navy-800">{p.name}</span>
                <span className="text-xs font-semibold text-gold-600">👁 {p.viewCount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {data?.monthlyInquiries?.length > 0 && (
        <div className="card p-6">
          <h2 className="font-display font-semibold text-navy-950 mb-4">Monthly inquiries</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.monthlyInquiries} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0F294208" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#D4A24E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { to: '/exporter/company', icon: '🏢', title: 'Company Profile', desc: 'Manage your business details and verification status.' },
          { to: '/exporter/rfqs', icon: '📋', title: 'RFQ Inbox', desc: 'View and respond to quotation requests from importers.' },
          { to: '/exporter/documents', icon: '📄', title: 'Documents', desc: 'Upload invoices, packing lists, and certificates.' },
        ].map(item => (
          <Link key={item.to} to={item.to} className="card p-5 hover:shadow-md transition">
            <p className="text-2xl mb-2">{item.icon}</p>
            <p className="font-display font-semibold text-navy-950">{item.title}</p>
            <p className="text-xs text-navy-700/60 mt-1">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
