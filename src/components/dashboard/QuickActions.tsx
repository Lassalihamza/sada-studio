import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { Play, Sparkles, Rss, UploadCloud, Radio } from 'lucide-react';

interface QuickActionProps {
  onTriggerUpload: () => void;
  onTriggerYoutube: () => void;
  onTriggerRSS: () => void;
  onTriggerAI: () => void;
  id?: string;
}

export const QuickActions: React.FC<QuickActionProps> = ({
  onTriggerUpload,
  onTriggerYoutube,
  onTriggerRSS,
  onTriggerAI,
  id,
}) => {
  const { isRtl } = useLanguage();

  const actions = [
    {
      title: isRtl ? 'رفع صوت مباشر' : 'Fast Upload Stream',
      desc: isRtl ? 'ارفع ملفك الصوتي من جهازك' : 'Import local files dynamically',
      icon: <UploadCloud className="w-5 h-5" />,
      color: '#FF7A00',
      bgColor: 'rgba(255,122,0,0.15)',
      onClick: onTriggerUpload,
    },
    {
      title: isRtl ? 'حلقة YouTube' : 'YouTube Episode',
      desc: isRtl ? 'استيراد عبر رابط يوتيوب' : 'Transcribe using video link',
      icon: <Play className="w-5 h-5" />,
      color: 'rgba(255,60,60,0.8)',
      bgColor: 'rgba(255,60,60,0.12)',
      onClick: onTriggerYoutube,
    },
    {
      title: isRtl ? 'خلاصة RSS' : 'RSS Pod Stream',
      desc: isRtl ? 'اسحب تلقائياً من البودكاست' : 'Integrate RSS podcast links',
      icon: <Rss className="w-5 h-5" />,
      color: '#C97A4A',
      bgColor: 'rgba(201,122,74,0.15)',
      onClick: onTriggerRSS,
    },
    {
      title: isRtl ? 'توليد ذكي AI' : 'Smart AI Agent',
      desc: isRtl ? 'اكتب تدوينة فورية بالذكاء' : 'Compose promotional tweets',
      icon: <Sparkles className="w-5 h-5" />,
      color: 'rgba(180,120,255,0.8)',
      bgColor: 'rgba(180,120,255,0.15)',
      onClick: onTriggerAI,
    },
  ];

  // In RTL, the items should stagger from right to left!
  const alignedActions = isRtl ? [...actions] : [...actions].reverse();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      id={id || 'dashboard-quick-actions'}
      className="quick-actions-grid grid grid-cols-2 md:grid-cols-4 gap-4 mt-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {alignedActions.map((action, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          onClick={action.onClick}
          className="quick-action-card group relative bg-white/[0.03] hover:bg-white/[0.05] border border-white/5 hover:border-primary-orange/20 rounded-2xl p-5 flex flex-col items-start gap-4 cursor-pointer transition-all hover:-translate-y-1 shadow-md hover:shadow-[0_12px_45px_rgba(255,122,0,0.06)]"
        >
          {/* Circular Glass Accent Layer */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-105 duration-300"
            style={{
              color: action.color,
              backgroundColor: action.bgColor,
              boxShadow: `inset 0 0 10px ${action.bgColor}`,
            }}
          >
            {action.icon}
          </div>

          <div className="text-right w-full">
            <h4 className="text-sm font-semibold text-bone mb-1 group-hover:text-[#FF7A00] transition-colors leading-tight">
              {action.title}
            </h4>
            <p className="text-[11px] text-white/55 leading-relaxed leading-snug">
              {action.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
