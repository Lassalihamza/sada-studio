import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { AudioLines, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  onTriggerUpload: () => void;
  id?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onTriggerUpload, id }) => {
  const { isRtl } = useLanguage();

  return (
    <div
      id={id || 'dashboard-empty-state'}
      className="empty-state flex flex-col items-center justify-center min-h-[420px] p-8 border border-white/5 rounded-[24px] bg-white/[0.01] relative overflow-hidden"
    >
      {/* Background radial echo rings pulsing softly */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="w-[350px] h-[350px] rounded-full border border-[#FF7A00]/5 animate-ping opacity-25" style={{ animationDuration: '6s' }} />
        <div className="w-[280px] h-[280px] rounded-full border border-[#FF7A00]/10 animate-ping opacity-30" style={{ animationDuration: '4s' }} />
        <div className="w-[200px] h-[200px] rounded-full border border-[#FF7A00]/15 animate-ping opacity-40" style={{ animationDuration: '3s' }} />
      </div>

      {/* Centered Glass Circle (200px) containing the pulsing Audio wave */}
      <motion.div
        className="w-[180px] h-[180px] rounded-full bg-white/[0.02]/10 backdrop-blur-md border border-[#FF7A00]/25 flex items-center justify-center relative z-10 shadow-lg mb-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-[4px] h-[50px]">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="w-[3.5px] rounded-full bg-[#FF7A00]"
              animate={{
                scaleY: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
              style={{
                height: '40px',
                transformOrigin: 'center',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Text Section */}
      <div className="relative z-10 max-w-[480px] text-center mb-6">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
          {isRtl ? 'ابدأ رحلتك الصوتية الأولى' : 'Establish Your First Sonic Path'}
        </h3>
        <p className="text-sm md:text-base text-white/50 leading-relaxed">
          {isRtl
            ? 'ارفع أول حلقة وسنحوّلها تلقائياً إلى ملخصات ذكية، اقتباسات ممتازة، ومحتوى جاهز للنشر خلال دقائق.'
            : 'Upload your first raw wave stream and see it transformed into semantic summaries, quotes, and social content.'}
        </p>
      </div>

      {/* Button CTA */}
      <div className="relative z-10">
        <button
          onClick={onTriggerUpload}
          className="relative group overflow-hidden cursor-pointer bg-[#FF7A00] text-black font-semibold text-sm md:text-base py-3 px-8 rounded-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(255,122,0,0.45)]"
        >
          {/* Subtle slow glow pulse */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-shimmer" style={{ animationDuration: '3s' }} />
          <span className="flex items-center gap-2">
            <AudioLines className="w-5 h-5 text-black" />
            <span>{isRtl ? 'رفع أول حلقة صوتية الآن' : 'Upload First Episode'}</span>
          </span>
        </button>
      </div>
    </div>
  );
};
