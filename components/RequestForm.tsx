'use client';

import { useState } from 'react';

export default function RequestForm() {
  const [form, setForm] = useState({ name: '', phone: '', needs: '', location: '' });
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Care request:', form);
    setDone(true);
  };

  if (done) return <div className="bg-teal-50 p-6 rounded">Request sent. We'll match you soon.</div>;

  return (
    <form onSubmit={submit} className="bg-white shadow rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold">Request Care</h3>
      <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border p-2 rounded" required />
      <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full border p-2 rounded" required />
      <input placeholder="City / ZIP" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full border p-2 rounded" required />
      <textarea placeholder="Care needs (e.g. mobility help, meals)" value={form.needs} onChange={e => setForm({...form, needs: e.target.value})} className="w-full border p-2 rounded" rows={4} />
      <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded">Submit Request</button>
    </form>
  );
}
