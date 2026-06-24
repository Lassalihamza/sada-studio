import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  id?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, action, id }) => {
  const { isRtl } = useLanguage();

  return (
    <div
      id={id || 'page-header-container'}
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-white/5 mb-8 select-none"
    >
      <div className={`flex flex-col gap-1 ${isRtl ? 'text-right' : 'text-left'}`}>
        <h1 className="text-xl md:text-3xl font-extrabold text-[#F2EDE6] font-sans tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-xs md:text-sm text-white/50 leading-relaxed font-cairo">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="flex items-center gap-3 shrink-0">
          {action}
        </div>
      )}
    </div>
  );
};
