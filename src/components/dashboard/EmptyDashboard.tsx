import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Mic, ArrowLeft, ArrowRight } from 'lucide-react';

export const EmptyDashboard: React.FC = () => {
  const { isRtl } = useLanguage();

  const handleLaunchUpload = () => {
    // Triggers file selector input on HeroUploadSection
    document.getElementById('file-input')?.click();
  };

  return (
    <div className="empty-dashboard select-none" id="empty-dashboard-container">
      {/* Visual ring cluster */}
      <div className="empty-dashboard__circle">
        <div className="empty-dashboard__ring" />
        <div className="empty-dashboard__ring" />
        <div className="empty-dashboard__ring" />
        <Mic className="w-8 h-8 text-[#FF7A00]" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h2 className="empty-dashboard__title">
          {isRtl ? 'استوديوك ينتظر أول صوت' : 'Your studio awaits its first voice'}
        </h2>
        <p className="empty-dashboard__body">
          {isRtl 
            ? 'ارفع حلقتك الأولى وسنحوّلها إلى ملخصات، اقتباسات، ومحتوى جاهز للنشر خلال دقائق.'
            : 'Upload your first episode and we will transform it into summaries, show notes, and quotes within minutes.'}
        </p>
      </div>

      <button
        type="button"
        onClick={handleLaunchUpload}
        className="px-6 h-11 rounded-xl bg-[#FF7A00] text-[#0B0B0F] font-bold text-sm hover:shadow-lg transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
        id="empty-dashboard-trigger-btn"
      >
        <span>{isRtl ? 'رفع أول حلقة الآن' : 'Start uploading now'}</span>
        {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default EmptyDashboard;
