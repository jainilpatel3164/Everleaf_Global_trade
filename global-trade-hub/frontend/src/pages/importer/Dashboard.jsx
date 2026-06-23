import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { StatCard, Spinner, PageHeader } from '../../components/UI.jsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function ImporterDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/importer').then(r => setData(r.data)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <PageHeader title="Importer Dashboard" subtitle="Track your sourcing activity." action={<Link to="/products" className="btn-gold">Browse products</Link>} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard label="RFQs Sent" value={data?.totalRFQsSent ?? 0} />
        <StatCard label="Awaiting Quote" value={data?.quoted ?? 0} />
        <StatCard label="Orders Accepted" value={data?.accepted ?? 0} accent />
      </div>
      {data?.monthlyInquiries?.length > 0 && (
        <div className="card p-6">
          <h2 className="font-display font-semibold text-navy-950 mb-4">My RFQ activity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.monthlyInquiries} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0F294208" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#0F2942" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { to: '/products', icon: '🗂️', title: 'Browse Products', desc: 'Search 8,000+ export-ready products from verified Indian suppliers.' },
          { to: '/importer/rfqs', icon: '📋', title: 'My RFQs', desc: 'Track quotation requests you have submitted to exporters.' },
          { to: '/tools', icon: '🛠️', title: 'Trade Tools', desc: 'Currency converter, shipping estimator, and more.' },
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
