import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface StatusBadgeProps {
  status: 'completed' | 'processing' | 'failed';
  id?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, id }) => {
  const { lang, isRtl } = useLanguage();

  const getLabelAndStyles = () => {
    switch (status) {
      case 'completed':
        return {
          label: isRtl ? 'مكتمل' : 'Completed',
          classes: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
        };
      case 'processing':
        return {
          label: isRtl ? 'جاري المعالجة...' : 'Processing...',
          classes: 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse',
        };
      case 'failed':
        return {
          label: isRtl ? 'فشل المعالجة' : 'Failed',
          classes: 'bg-red-500/10 text-red-500 border border-red-500/20',
        };
    }
  };

  const { label, classes } = getLabelAndStyles();

  return (
    <span
      id={id || `status-${status}`}
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${classes}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 ml-1.5" />
      {label}
    </span>
  );
};
