"use client";

import { Check, Copy, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

interface ShareButtonProps {
  text: string;
  label?: string;
}

export function ShareButton({ text, label = "Share result" }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
      onClick={copy}
      type="button"
    >
      {copied ? <Check aria-hidden className="h-4 w-4 text-[var(--grass)]" /> : <Copy aria-hidden className="h-4 w-4" />}
      <span>{copied ? "Copied" : label}</span>
      <LinkIcon aria-hidden className="h-4 w-4 opacity-60" />
    </button>
  );
}
