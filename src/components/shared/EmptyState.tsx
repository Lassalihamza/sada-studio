import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { Search, AudioLines, FileAudio, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export type EmptyStateVariant =
  | 'no-projects'    // لا مشاريع في صفحة المشاريع
  | 'no-results'     // بحث بلا نتائج
  | 'no-content'     // تبويب المحتوى الاجتماعي فارغ
  | 'upload-ready';  // الحالة الافتراضية للداشبورد

interface EmptyStateProps {
  variant: EmptyStateVariant;
  onAction?: () => void;
  id?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ variant, onAction, id }) => {
  const { isRtl } = useLanguage();

  const getVariantData = () => {
    switch (variant) {
      case 'no-projects':
        return {
          icon: <FileAudio className="w-10 h-10 text-[#FF7A00]" />,
          title: isRtl ? 'استوديوك ينتظر أول صوت' : 'Your studio is waiting for the first sound',
          body: isRtl 
            ? 'ارفع أول حلقة وسنحوّلها لمحتوى جاهز للنشر خلال دقائق.' 
            : 'Upload your first episode and we will transform it into publish-ready content in minutes.',
          cta: isRtl ? 'رفع أول حلقة' : 'Upload first episode',
        };
      case 'no-results':
        return {
          icon: <Search className="w-10 h-10 text-[#FF7A00]" />,
          title: isRtl ? 'لا نتائج مطابقة' : 'No matching results',
          body: isRtl 
            ? 'جرّب كلمات بحث مختلفة أو تصفية أقل تقييداً.' 
            : 'Try different search keywords or a less restrictive filter.',
          cta: isRtl ? 'مسح الفلاتر' : 'Clear filters',
        };
      case 'no-content':
        return {
          icon: <Sparkles className="w-10 h-10 text-[#FF7A00] animate-pulse" />,
          title: isRtl ? 'المحتوى يُولَّد...' : 'Content is generating...',
          body: isRtl 
            ? 'انتظر اكتمال المعالجة وستجد المحتوى جاهزاً هنا.' 
            : 'Wait for the processing to complete and you will find your content ready here.',
          cta: null,
        };
      case 'upload-ready':
      default:
        return {
          icon: <AudioLines className="w-10 h-10 text-[#FF7A00]" />,
          title: isRtl ? 'جاهز لتحويل حلقتك القادمة؟' : 'Ready to convert your next episode?',
          body: isRtl 
            ? 'ارفع الحلقة، ودع صدى يحوّلها إلى محتوى.' 
            : 'Upload the episode and let Sada convert it into content.',
          cta: isRtl ? 'رفع حلقة جديدة' : 'Upload new episode',
        };
    }
  };

  const data = getVariantData();

  return (
    <div
      id={id || `empty-state-${variant}`}
      className="empty-state flex flex-col items-center justify-center min-h-[380px] p-8 border border-white/5 rounded-[24px] bg-white/[0.015] relative overflow-hidden select-none"
    >
      {/* Background radial echo rings pulsing softly */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="w-[300px] h-[300px] rounded-full border border-[#FF7A00]/5 animate-ping opacity-25" style={{ animationDuration: '6s' }} />
        <div className="w-[220px] h-[220px] rounded-full border border-[#FF7A00]/10 animate-ping opacity-30" style={{ animationDuration: '4.5s' }} />
      </div>

      {/* Centered Glass Circle */}
      <motion.div
        className="w-[120px] h-[120px] rounded-full bg-white/[0.03] backdrop-blur-md border border-[#FF7A00]/15 flex items-center justify-center relative z-10 shadow-lg mb-6"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
      >
        {data.icon}
      </motion.div>

      {/* Text Section */}
      <div className="relative z-10 max-w-[440px] text-center mb-6">
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">
          {data.title}
        </h3>
        <p className="text-xs md:text-sm text-white/50 leading-relaxed">
          {data.body}
        </p>
      </div>

      {/* Button CTA */}
      {data.cta && onAction && (
        <div className="relative z-10">
          <Button
            variant="outline"
            onClick={onAction}
            className="px-6 py-2 h-10 text-xs font-semibold rounded-xl flex items-center gap-2"
          >
            {data.cta}
          </Button>
        </div>
      )}
    </div>
  );
};
