import { useState } from 'react';
import { TranslationDict } from '../types';
import { Clock, Calendar, Volume2, AlertTriangle, ShieldCheck, Cpu, ArrowLeftRight, CheckCircle2, X } from 'lucide-react';

interface FeaturesProblemSolutionProps {
  t: TranslationDict;
}

export default function FeaturesProblemSolution({ t }: FeaturesProblemSolutionProps) {
  const [activeSide, setActiveSide] = useState<'both' | 'before' | 'after'>('both');

  return (
    <section id="compare-section" className="py-24 relative overflow-hidden bg-brand-bg">
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fadeIn">
          <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/10 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
            {t.dir === 'rtl' ? 'المقارنة الحاسمة' : 'The Paradigm Shift'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight font-cairo">
            {t.problemSolution.title}
          </h2>
          <p className="text-white/60 mt-4 text-base sm:text-lg leading-relaxed">
            {t.problemSolution.subtitle}
          </p>

          {/* Slider trigger tabs for reactive view */}
          <div className="flex items-center justify-center gap-1.5 bg-brand-layer2 p-1 rounded-xl border border-white/5 w-fit mx-auto mt-8 text-xs font-semibold" id="compare-view-selector">
            <button
              onClick={() => setActiveSide('before')}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSide === 'before' 
                  ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              ⚠️ {t.problemSolution.beforeLabel}
            </button>
            <button
              onClick={() => setActiveSide('both')}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSide === 'both' 
                  ? 'bg-primary-orange text-[#0B0B0F]' 
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 inline-block mr-1" />
              {t.dir === 'rtl' ? 'الكل' : 'Both Sides'}
            </button>
            <button
              onClick={() => setActiveSide('after')}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSide === 'after' 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              ✨ {t.problemSolution.afterLabel}
            </button>
          </div>
        </div>

        {/* COMPARISON PANELS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LEFT SIDE: BEFORE SADA (STRESS, GRIEF, CHAOS) */}
          {(activeSide === 'both' || activeSide === 'before') && (
            <div id="before-sada-panel" className="glass-panel rounded-3xl p-8 border-red-500/10 hover:border-red-500/20 bg-gradient-to-b from-[#1C1318] to-brand-bg transition-all duration-300">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center text-red-500 border border-red-500/30">
                    <AlertTriangle className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-400 font-cairo">{t.problemSolution.leftTitle}</h3>
                    <p className="text-xs text-white/40 uppercase font-mono">{t.problemSolution.beforeLabel}</p>
                  </div>
                </div>
                <span className="text-xs bg-red-500/10 text-red-400 px-2.5 py-1 rounded-full font-mono border border-red-500/20">
                  {t.dir === 'rtl' ? '٦-١٠ ساعات تضيع' : '6-10 Hours lost'}
                </span>
              </div>

              {/* Stress Blocks list */}
              <div className="space-y-6">
                
                {/* Issue 1 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    <Clock className="w-4 h-4 text-white/50" />
                  </div>
                  <div>
                    <h4 className="text-white/90 font-semibold text-sm mb-1">{t.problemSolution.wasteHeading}</h4>
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{t.problemSolution.wasteDesc}</p>
                    <div className="mt-2 text-red-400 font-mono text-[11px] font-bold bg-red-500/5 py-1 px-2.5 rounded border border-red-500/10 w-fit">
                      {t.problemSolution.wasteMetric}
                    </div>
                  </div>
                </div>

                {/* Issue 2 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    <Calendar className="w-4 h-4 text-white/50" />
                  </div>
                  <div>
                    <h4 className="text-white/90 font-semibold text-sm mb-1">
                      {t.dir === 'rtl' ? 'ضعف الاستمرارية وقلة الانتشار' : 'The Void of Quiet Channels'}
                    </h4>
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                      {t.dir === 'rtl'
                        ? 'تترك منصاتك خاملة لأسابيع لأن إعادة صياغة محتوى الحلقة تأخذ وقتاً يفوق طاقتك اليومية من العمل الشاق.'
                        : 'Your accounts sit empty because recycling transcript structures manually requires massive effort, leading to missed opportunities.'}
                    </p>
                  </div>
                </div>

                {/* Issue 3 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                    <Volume2 className="w-4 h-4 text-white/50" />
                  </div>
                  <div>
                    <h4 className="text-white/90 font-semibold text-sm mb-1">{t.problemSolution.qualityHeading}</h4>
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{t.problemSolution.qualityDesc}</p>
                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-red-400 font-medium">
                      <X className="w-3.5 h-3.5" />
                      <span>{t.problemSolution.qualityBad}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* RIGHT SIDE: AFTER SADA (ELEGANT GLOW, EFFICIENCY, TRANSCRIPTION) */}
          {(activeSide === 'both' || activeSide === 'after') && (
            <div id="after-sada-panel" className="glass-panel rounded-3xl p-8 border-primary-orange/20 hover:border-primary-orange/30 bg-gradient-to-b from-[#191512] to-brand-bg transition-all duration-300 relative overflow-hidden">
              {/* Corner Glow Overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-orange/10 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-orange/15 flex items-center justify-center text-primary-orange border border-primary-orange/20">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary-orange font-cairo">{t.problemSolution.rightTitle}</h3>
                    <p className="text-xs text-white/40 uppercase font-mono">{t.problemSolution.afterLabel}</p>
                  </div>
                </div>
                <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full font-mono font-bold border border-emerald-500/20">
                  ⚡ {t.dir === 'rtl' ? 'تنفيذ كامل في ٨ دقائق' : 'Ready in 8 Mins'}
                </span>
              </div>

              {/* Delight Blocks list */}
              <div className="space-y-6">
                
                {/* Solution 1 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20">
                    <Clock className="w-4 h-4 text-primary-orange" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">
                      {t.dir === 'rtl' ? 'سرعة المعالجة والراحة التامة' : 'Instant Processing Freedom'}
                    </h4>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed text-bone">
                      {t.dir === 'rtl'
                        ? 'ارفع الحلقة واذهب لشرب القهوة. في غضون دقيقتين تجد نصوصك وملخصاتك واقتباساتك مصاغة ومنسقة للتصدير والاستخدام المباشر.'
                        : 'Upload and take a sip of coffee. Within two ticks our automated engines serve transcripts and visual soundbite scripts ready for deployment.'}
                    </p>
                    <div className="mt-2 text-emerald-400 font-mono text-[11px] font-bold bg-emerald-500/5 py-1 px-2.5 rounded border border-emerald-500/10 w-fit">
                      {t.dir === 'rtl' ? 'توفير ٩٧٪ من الوقت المعتاد' : '97% Time preserved'}
                    </div>
                  </div>
                </div>

                {/* Solution 2 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20">
                    <Calendar className="w-4 h-4 text-primary-orange" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{t.problemSolution.consistencyHeading}</h4>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed text-bone">{t.problemSolution.consistencyDesc}</p>
                  </div>
                </div>

                {/* Solution 3 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20">
                    <Cpu className="w-4 h-4 text-primary-orange" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{t.dir === 'rtl' ? 'النبرة الفريدة والهوية الأصيلة' : 'Preserved Signature Tonality'}</h4>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed text-bone">{t.problemSolution.qualityDesc}</p>
                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{t.problemSolution.qualityGood}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
