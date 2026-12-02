'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function CodeBlock({
  code,
  copyLabel,
  copiedLabel,
}: {
  code: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context): nothing to do
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 py-2 pl-4 pr-2 font-mono text-sm">
      <span className="select-none text-ghotso-primary" aria-hidden="true">
        ›
      </span>
      <code className="flex-1 overflow-x-auto whitespace-nowrap py-1 text-ghotso-text">{code}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? copiedLabel : copyLabel}
        title={copied ? copiedLabel : copyLabel}
        className="shrink-0 rounded-lg p-2 text-ghotso-text-muted transition-colors hover:bg-white/5 hover:text-ghotso-primary"
      >
        <Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" />
      </button>
    </div>
  );
}
