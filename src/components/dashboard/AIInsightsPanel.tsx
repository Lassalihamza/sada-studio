import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, Search, Lightbulb, BarChart3, Zap, RefreshCw, CheckCircle2 } from 'lucide-react';
import { mockInsights, MockInsight } from '../../lib/mock/dashboard';

interface AIInsightsPanelProps {
  id?: string;
}

export const AIInsightsPanel: React.FC<AIInsightsPanelProps> = ({ id }) => {
  const { lang, isRtl } = useLanguage();
  const [insights, setInsights] = useState<MockInsight[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  // Simulate thinking delay upon mount to match user experience "AI thinking/analysing the feed"
  useEffect(() => {
    const timer = setTimeout(() => {
      setInsights(mockInsights);
      setIsAnalyzing(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleInteractiveAction = (insightText: string) => {
    alert(
      isRtl
        ? `تفعيل التوصية الذكية:\n"${insightText}"\nسيتم فتح لوحة تحرير صدى الذكية فور مواءمتها!`
        : `Triggered recommendation action:\n"${insightText}"\nPreparing editor platform workspaces.`
    );
  };

  return (
    <div
      id={id || 'dashboard-ai-insights-panel'}
      className="ai-insights-panel w-full bg-white/[0.02]/10 border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col gap-4 relative overflow-hidden"
    >
      {/* Background glow resembling inkDrift */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF7A00]/[0.02] via-[#C97A4A]/[0.02] to-transparent pointer-events-none select-none z-0" />

      {/* Header Row */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 relative z-10 select-none">
        {/* Left: green active pulse indicator */}
        <div className="flex items-center gap-1.5 bg-emerald-500/10 py-1 px-2.5 rounded-full border border-emerald-500/25">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          <span className="text-[10px] font-semibold text-emerald-400 font-mono uppercase tracking-wider">
            {isRtl ? 'نشط' : 'Active'}
          </span>
        </div>

        {/* Right: Icon + Arabic Title */}
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary-orange animate-pulse" />
          <h3 className="text-sm md:text-base font-bold text-white">
            {isRtl ? 'توصيات صدى الذكية' : 'Sada Smart Insights'}
          </h3>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isAnalyzing ? (
          <motion.div
            key="loading"
            className="flex flex-col items-center justify-center py-12 gap-3 text-center opacity-60 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RefreshCw className="w-6 h-6 text-primary-orange animate-spin" />
            <p className="text-xs text-white/50 leading-relaxed font-mono">
              {isRtl ? 'جاري لقط المؤشرات الجارية وصناعة الرؤى...' : 'Refactoring podcast transcript structures...'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            className="flex flex-col gap-3 relative z-10"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {insights.map((insight, index) => {
              // Map icon selection dynamically based on type
              const getIconAndClass = () => {
                switch (insight.type) {
                  case 'discovery':
                    return {
                      iconElement: <Search className="w-4.5 h-4.5" />,
                      color: 'text-[#FF7A00]',
                      border: 'border-[#FF7A00]/20 hover:border-[#FF7A00]/40',
                      badgeBg: 'bg-[#FF7A00]/10',
                    };
                  case 'idea':
                    return {
                      iconElement: <Lightbulb className="w-4.5 h-4.5" />,
                      color: 'text-amber-400',
                      border: 'border-amber-400/20 hover:border-amber-400/40',
                      badgeBg: 'bg-amber-400/10',
                    };
                  case 'publish':
                    return {
                      iconElement: <BarChart3 className="w-4.5 h-4.5" />,
                      color: 'text-sky-400',
                      border: 'border-sky-400/20 hover:border-sky-400/40',
                      badgeBg: 'bg-sky-400/10',
                    };
                  case 'action':
                    return {
                      iconElement: <Zap className="w-4.5 h-4.5" />,
                      color: 'text-violet-400',
                      border: 'border-violet-400/20 hover:border-violet-400/40',
                      badgeBg: 'bg-violet-400/10',
                    };
                }
              };

              const styleDetails = getIconAndClass();

              return (
                <motion.div
                  key={index}
                  className={`insight-card p-4 rounded-xl border bg-white/[0.015] hover:bg-white/[0.025] flex gap-3.5 cursor-pointer transition-all duration-300 transform hover:-translate-x-2 rtl:hover:translate-x-2 ${styleDetails?.border}`}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4 },
                    },
                  }}
                  onClick={() => handleInteractiveAction(insight.text)}
                >
                  {/* Icon Block */}
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${styleDetails?.badgeBg} ${styleDetails?.color}`}
                  >
                    {styleDetails?.iconElement}
                  </div>

                  <div className="flex-1 mt-0.5 text-right">
                    <p className="text-xs md:text-sm font-semibold text-bone leading-relaxed">
                      {insight.text}
                    </p>

                    {/* Render action button if required */}
                    {insight.cta && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleInteractiveAction(insight.text);
                        }}
                        className="mt-3.5 inline-flex items-center gap-1 py-1.5 px-3.5 rounded-lg text-[10px] font-bold text-black bg-primary-orange hover:opacity-90 transition-all cursor-pointer"
                      >
                        <Zap className="w-3 h-3 text-black fill-black" />
                        <span>{isRtl ? 'توليد ملخص الآن' : 'Draft Summary Stream'}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
