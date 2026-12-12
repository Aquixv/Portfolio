'use client';

import { Mail, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-90 transition"
    >
      {copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
      {copied ? 'Copied!' : email}
    </button>
  );
}
