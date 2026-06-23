import React, { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { PageHeader, Spinner, EmptyState, Alert } from '../../components/UI.jsx';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get('/admin/users', { params: filter ? { role: filter } : {} })
      .then(r => setUsers(r.data.users))
      .catch(()=>{})
      .finally(()=>setLoading(false));
  }, [filter]);

  const toggleActive = async (user) => {
    try {
      const res = await api.put(`/admin/users/${user._id}/status`, { isActive: !user.isActive });
      setUsers(us => us.map(u => u._id === user._id ? res.data.user : u));
      setMsg({ type: 'success', text: `${user.name} ${!user.isActive ? 'activated' : 'deactivated'}.` });
    } catch(err) { setMsg({ type: 'error', text: err.response?.data?.message || 'Failed' }); }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="User Management" subtitle="Manage exporter and importer accounts." />
      {msg && <Alert type={msg.type} message={msg.text} />}
      <div className="flex gap-2">
        {['', 'exporter', 'importer', 'admin'].map(r => (
          <button key={r} onClick={() => setFilter(r)} className={`rounded-full border px-3 py-1 text-xs font-semibold transition capitalize ${filter === r ? 'bg-navy-900 text-white border-navy-900' : 'border-navy-900/15 bg-white text-navy-700'}`}>
            {r || 'All'}
          </button>
        ))}
      </div>
      {loading ? <div className="flex justify-center py-12"><Spinner /></div>
        : users.length === 0 ? <EmptyState icon="👥" title="No users found" />
        : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-navy-900/8 bg-navy-900/3">
                <tr>{['Name','Email','Role','Country','Joined','Status',''].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-navy-700/60">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-navy-900/2">
                    <td className="px-4 py-3 font-medium text-navy-950">{u.name}</td>
                    <td className="px-4 py-3 text-navy-700/70 text-xs">{u.email}</td>
                    <td className="px-4 py-3"><span className="badge bg-navy-900/8 text-navy-800 capitalize">{u.role}</span></td>
                    <td className="px-4 py-3 text-navy-700/70">{u.country || '—'}</td>
                    <td className="px-4 py-3 text-navy-700/60 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${u.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.role !== 'admin' && (
                        <button onClick={() => toggleActive(u)} className={`text-xs font-semibold ${u.isActive ? 'text-red-500 hover:text-red-700' : 'text-emerald-600 hover:text-emerald-800'}`}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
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
