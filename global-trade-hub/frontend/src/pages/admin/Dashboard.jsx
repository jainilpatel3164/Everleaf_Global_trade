import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { StatCard, Spinner, PageHeader } from '../../components/UI.jsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('/analytics/admin').then(r => setData(r.data)).catch(()=>{}).finally(()=>setLoading(false));
  }, []);
  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;
  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" subtitle="Platform-wide trade analytics." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Users" value={data?.totalUsers ?? 0} />
        <StatCard label="Exporters" value={data?.totalExporters ?? 0} />
        <StatCard label="Importers" value={data?.totalImporters ?? 0} />
        <StatCard label="Total RFQs" value={data?.totalRFQs ?? 0} accent />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Companies" value={data?.totalCompanies ?? 0} />
        <StatCard label="Verified" value={data?.verifiedCompanies ?? 0} />
        <StatCard label="Products" value={data?.totalProducts ?? 0} />
        <StatCard label="Approved Products" value={data?.approvedProducts ?? 0} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {data?.monthlyInquiries?.length > 0 && (
          <div className="card p-6">
            <h2 className="font-display font-semibold text-navy-950 mb-4">Monthly RFQs</h2>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={data.monthlyInquiries} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0F294208" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#D4A24E" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
        {data?.topImportingCountries?.length > 0 && (
          <div className="card p-6">
            <h2 className="font-display font-semibold text-navy-950 mb-4">Top importing countries</h2>
            <div className="space-y-2">
              {data.topImportingCountries.map((c, i) => (
                <div key={c.country} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-navy-700/40 w-4">{i+1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-0.5">
                      <span className="text-sm text-navy-950">{c.country}</span>
                      <span className="text-xs font-semibold text-navy-950">{c.count}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-navy-900/8">
                      <div className="h-full rounded-full bg-gold-500" style={{ width: `${(c.count / data.topImportingCountries[0].count) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { to: '/admin/companies', icon: '🏢', title: 'Verify Companies', desc: `${(data?.totalCompanies ?? 0) - (data?.verifiedCompanies ?? 0)} pending verification.` },
          { to: '/admin/products', icon: '📦', title: 'Approve Products', desc: `${(data?.totalProducts ?? 0) - (data?.approvedProducts ?? 0)} pending approval.` },
          { to: '/admin/users', icon: '👥', title: 'Manage Users', desc: `${data?.totalUsers ?? 0} registered accounts.` },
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
