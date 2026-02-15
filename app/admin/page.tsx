'use client';
import { useState } from 'react';

export default function AdminPage() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle');

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirm('Are you sure you want to send this to EVERYONE?')) return;
    
    setStatus('sending');

    const res = await fetch('/api/broadcast', {
      method: 'POST',
      body: JSON.stringify({ subject, message, password }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      setStatus('success');
      setSubject('');
      setMessage('');
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 flex justify-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-8 text-blue-500">Admin Broadcast Center</h1>
        
        <form onSubmit={handleBroadcast} className="space-y-6 bg-slate-900 p-8 rounded-2xl border border-white/10">
          
          {/* Security Check */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Admin Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Enter secret key..."
              required 
            />
          </div>

          <hr className="border-white/10" />

          {/* Email Content */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Email Subject</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Weekly Newsletter #1"
              required 
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">Message (HTML allowed)</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full h-64 bg-black border border-white/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              placeholder="<p>Hello everyone...</p>"
              required 
            />
            <p className="text-xs text-slate-500 mt-2">Tip: Use &lt;br&gt; for new lines and &lt;b&gt; for bold.</p>
          </div>

          <button 
            type="submit" 
            disabled={status === 'sending'}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all"
          >
            {status === 'sending' ? 'Sending Broadcast...' : 'Send to All Subscribers'}
          </button>

          {status === 'success' && <p className="text-green-400 text-center">Broadcast Sent Successfully!</p>}
          {status === 'error' && <p className="text-red-400 text-center">Failed. Check password or logs.</p>}
        </form>
      </div>
    </div>
  );
}