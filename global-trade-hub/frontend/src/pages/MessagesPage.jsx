import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Spinner, EmptyState, PageHeader } from '../components/UI.jsx';

export default function MessagesPage() {
  const { user } = useAuth();
  const [threads, setThreads] = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get('/messages/threads')
      .then(res => setThreads(res.data.threads))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeContact) return;
    api.get(`/messages/with/${activeContact._id}`)
      .then(res => setMessages(res.data.messages))
      .catch(() => {});
  }, [activeContact]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    try {
      const res = await api.post('/messages', { recipientId: activeContact._id, body });
      setMessages(m => [...m, res.data.message]);
      setBody('');
    } catch {}
    finally { setSending(false); }
  };

  return (
    <div className="space-y-4">
      <PageHeader title="Messages" subtitle="Your trade conversations." />
      <div className="card flex overflow-hidden" style={{ minHeight: 520 }}>
        {/* Thread list */}
        <div className="w-64 shrink-0 border-r border-navy-900/8 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-8"><Spinner className="h-6 w-6" /></div>
          ) : threads.length === 0 ? (
            <div className="p-4 text-center text-xs text-navy-700/50">No conversations yet.</div>
          ) : (
            <div>
              {threads.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActiveContact(t.contact)}
                  className={`w-full px-4 py-3 text-left hover:bg-navy-900/4 transition border-b border-navy-900/5 ${activeContact?._id === t.contact._id ? 'bg-gold-400/10' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-navy-950">{t.contact.name}</p>
                    {t.unread && <span className="h-2 w-2 rounded-full bg-gold-500" />}
                  </div>
                  <p className="text-xs text-navy-700/50 capitalize">{t.contact.role}</p>
                  <p className="mt-0.5 text-xs text-navy-700/40 line-clamp-1">{t.lastMessage}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Conversation */}
        <div className="flex flex-1 flex-col">
          {activeContact ? (
            <>
              <div className="border-b border-navy-900/8 px-4 py-3">
                <p className="font-display font-semibold text-navy-950">{activeContact.name}</p>
                <p className="text-xs text-navy-700/50 capitalize">{activeContact.role}</p>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 380 }}>
                {messages.map((msg) => {
                  const mine = msg.sender === user._id || msg.sender?._id === user._id;
                  return (
                    <div key={msg._id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${mine ? 'bg-navy-950 text-white' : 'bg-navy-900/8 text-navy-950'}`}>
                        {msg.body}
                      </div>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>
              <form onSubmit={sendMessage} className="flex gap-2 border-t border-navy-900/8 p-3">
                <input
                  className="input flex-1"
                  value={body}
                  onChange={e => setBody(e.target.value)}
                  placeholder="Type your message…"
                />
                <button className="btn-primary" disabled={sending || !body.trim()}>Send</button>
              </form>
            </>
          ) : (
            <EmptyState icon="💬" title="Select a conversation" desc="Pick a contact from the left to start messaging." />
          )}
        </div>
      </div>
    </div>
  );
}
