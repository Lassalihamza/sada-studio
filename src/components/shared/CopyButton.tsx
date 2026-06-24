import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  id?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ text, label = 'نسخ', id }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className={`copy-btn flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 border
        ${copied 
          ? 'bg-emerald-500/12 border-emerald-500/25 text-emerald-400' 
          : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10 hover:text-white'
        }
      `}
      aria-label={copied ? 'تم النسخ' : label}
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-white/60" />}
      <span>{copied ? 'تم النسخ ✓' : label}</span>
    </button>
  );
};
