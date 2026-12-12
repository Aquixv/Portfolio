'use client';

import { useState } from 'react';
import { loginAdmin } from '@/app/actions';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';
import Link from 'next/link';

export function AdminLogin() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await loginAdmin(password);
    setLoading(false);
    if (res?.error) toast.error(res.error);
    else toast.success('Welcome back!');
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-4"
      >
        <div className="flex items-center gap-2 font-semibold text-lg">
          <Lock className="w-5 h-5" /> Admin Access
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter ADMIN_PASSWORD..."
          className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm"
          required
        />
        <button
          disabled={loading}
          className="w-full py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Unlock Dashboard'}
        </button>
        <Link href="/" className="block text-center text-xs text-zinc-500 hover:underline">
          ← Back to Portfolio
        </Link>
      </form>
    </div>
  );
}
