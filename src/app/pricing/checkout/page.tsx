'use client';

import { useEffect, useState, type FormEvent } from 'react';

const plans = ['Basic', 'Standard', 'Premium'] as const;

export default function DemoCheckout() {
  const [plan, setPlan] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const requested = query.get('plan') ?? query.get('package') ?? query.get('packageType') ?? '';
    setPlan(plans.find(value => value.toLowerCase() === requested.toLowerCase()) ?? '');
  }, []);

  async function choosePlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('');
    try {
      const response = await fetch('/api/pricing/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan }),
      });
      const data = await response.json();
      setStatus(response.ok ? 'Demo plan selected. No charge was made.' : data.error || 'Could not select the demo plan.');
    } catch {
      setStatus('Could not connect to checkout.');
    }
  }

  return <main className="mx-auto max-w-xl px-6 py-16">
    <h1 className="text-3xl font-bold">Demo checkout</h1>
    <p className="my-4">Try a plan at no cost.</p>
    <form onSubmit={choosePlan} className="space-y-4">
      <label className="block">Plan
        <select className="block w-full rounded border p-2" value={plan} onChange={event => setPlan(event.target.value)} required>
          <option value="">Choose a plan</option>
          {plans.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <button className="rounded bg-slate-900 px-4 py-2 text-white">Select demo plan</button>
    </form>
    {status && <p className="mt-4" role="status">{status}</p>}
    <a href="/login" className="mt-6 inline-block underline">Sign in</a>
  </main>;
}
