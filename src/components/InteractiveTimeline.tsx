import { useState } from 'react';
import { TranslationDict } from '../types';
import { Sparkles, FileAudio, Users, Quote, Linkedin, Send, Radio, MessageSquare, Zap, Eye } from 'lucide-react';

interface InteractiveTimelineProps {
  t: TranslationDict;
}

export default function InteractiveTimeline({ t }: InteractiveTimelineProps) {
  const [activeNode, setActiveNode] = useState<number>(0);

  const workflowSteps = [
    {
      titleAr: '🎙️ ١. رفع ملف الحلقة',
      titleEn: '🎙️ 1. Upload Raw Episode',
      descAr: 'ترفع ملفك الصوتي بأي صيغة كانت (MP3, WAV, M4A) إلى خوادمنا الآمنة بضغطة زر واحدة فقط.',
      descEn: 'Drop or select your podcast file. Our servers accommodate high-bandwidth formats safely and securely.',
      icon: FileAudio,
      tagAr: 'ثوانٍ معدودة',
      tagEn: 'Instant',
      color: 'text-primary-orange bg-primary-orange/10 border-primary-orange/30',
      preview: {
        titleAr: 'صندوق الرفع الآمن',
        titleEn: 'Secure Live S3 Bucket',
        snippetAr: 'حلقة_قصص_ريادة_١٤٧.wav • ٢٤٠ ميجابايت',
        snippetEn: 'episode_entrepreneurship_147.wav • 240 MB'
      }
    },
    {
      titleAr: '⚡ ٢. معالجة بالذكاء الاصطناعي',
      titleEn: '⚡ 2. Dedicated AI Parsing',
      descAr: 'تبدأ الخوارزميات بعزل الضجيج وترشيح الترددات وضبط مستويات الصوت وتحديد البصمة الصوتية لكل متحدث.',
      descEn: 'Our neural models filter ambient sounds, balance loudness, and isolate vocal frequencies.',
      icon: Sparkles,
      tagAr: 'خطوتان في خطوة',
      tagEn: 'Bimodal processing',
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
      preview: {
        titleAr: 'ترشيح الموجات عالي الدقة',
        titleEn: 'Neural Sound Balancing',
        snippetAr: 'تأثير إزالة الرياح: نشط • عزل الرنين الصوتي: ٩٨٪',
        snippetEn: 'Wind De-noising: Active • Acoustic Isolation: 98%'
      }
    },
    {
      titleAr: '📝 ٣. النص المكتوب الكامل',
      titleEn: '📝 3. Ultra-Accurate Script',
      descAr: 'يتحول الصوت إلى نصوص كاملة دقيقة بالثواني، مفهرسة بالأسماء ومقسمة بحسب المتحدثين بلهجتهم المحلية الفصحى أو العامية.',
      descEn: 'Voice converts into a clear, time-stamped script divided cleanly amongst speakers and custom customized names.',
      icon: Users,
      tagAr: 'دقة ٩٨٪',
      tagEn: '98% Speech precision',
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
      preview: {
        titleAr: 'محرر النصوص الذكي',
        titleEn: 'Bilingual Script Editor',
        snippetAr: '[03:15] سارة: "سنتحدث اليوم عن بداية من الصفر..."',
        snippetEn: '[03:15] Sarah: "We will address starting from scratch..."'
      }
    },
    {
      titleAr: '💡 ٤. استخراج الأفكار والملخص',
      titleEn: '💡 4. Deep Insight Extraction',
      descAr: 'تكتشف المنصة تلقائياً أهم الأفكار والنقاط الجوهرية، وتضع فصولاً وعلامات زمنية ومقتطفات ملهمة للجمهور.',
      descEn: 'The core algorithms deduce executive summaries, highlight takeaways, and map chapters with timestamps.',
      icon: Quote,
      tagAr: 'توفير الوقت',
      tagEn: 'Efficiency booster',
      color: 'text-pink-500 bg-pink-500/10 border-pink-500/30',
      preview: {
        titleAr: 'أجندة معالم الحلقة',
        titleEn: 'Podcast Chapter Engine',
        snippetAr: 'الفصل ١ (٠٠:٠٠): المقدمة • الفصل ٢ (٠٧:١٢): نقطة الرفض',
        snippetEn: 'Chapter 1 (00:00): Intro • Chapter 2 (07:12): The Pivot Point'
      }
    },
    {
      titleAr: '📱 ٥. توليد حزمة السوشيال ميديا',
      titleEn: '📱 5. Strategic Social Bundling',
      descAr: 'صياغة آلية ذكية لمنشورات LinkedIn الاحترافية، تعليقات Instagram وصور الاقتباسات، وبطاقات الترويج بلهجتك.',
      descEn: 'Generates gorgeous, platform-native textual copy and images crafted explicitly for organic post engagements.',
      icon: Linkedin,
      tagAr: 'جاهز للنشر',
      tagEn: 'Ready' ,
      color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/30',
      preview: {
        titleAr: 'استوديو التصاميم والنصوص',
        titleEn: 'Curated Campaign assets',
        snippetAr: 'منشور LinkedIn • مسودة خطة النشر الأسبوعي المجدولة',
        snippetEn: 'LinkedIn thread • Scheduled Weekly Campaign blueprint'
      }
    },
    {
      titleAr: '🚀 ٦. النشر الفوري بنقرة واحدة',
      titleEn: '🚀 6. Universal Deployment',
      descAr: 'انسخ المحتوى بضغطة زر، أو صدر الملف لـ Google Docs أو Notion أو اربط منصاتك مباشرة لمزامنة فورية سهلة.',
      descEn: 'Instantly download your transcript, synch with platforms, or deploy via webhook APIs.',
      icon: Send,
      tagAr: 'انتشار بلا حدود',
      tagEn: 'Omni-channel',
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/30',
      preview: {
        titleAr: 'مستودع المخرجات المنسق',
        titleEn: 'Distribution Dispatch',
        snippetAr: 'روابط تكامل Notion • خلاصة RSS جاهزة للتحديث',
        snippetEn: 'Notion Embeds connected • RSS Live feed sync ready'
      }
    }
  ];

  const isRtl = t.dir === 'rtl';

  return (
    <section id="workflow-section" className="py-24 bg-brand-layer1 relative overflow-hidden border-t border-b border-white/5">
      {/* Background audio vector line */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] bg-grid-overlay pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/5 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
            {isRtl ? 'دورة التوليد الفائقة' : 'Automated Pipeline'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight font-cairo">
            {t.timeline.title}
          </h2>
          <p className="text-white/60 mt-4 text-base sm:text-lg leading-relaxed">
            {t.timeline.subtitle}
          </p>
        </div>

        {/* TWO COLUMN GRID WITH TIMELINE CONNECTOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: CLICKABLE NODE TIMELINE (7 COLS on big screens) */}
          <div className="lg:col-span-7 space-y-4">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeNode === index;
              return (
                <div
                  key={index}
                  onClick={() => setActiveNode(index)}
                  className={`group relative cursor-pointer p-6 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'glass-panel border-primary-orange/30 bg-primary-orange/[0.04] shadow-lg shadow-primary-orange/5'
                      : 'border-white/5 hover:border-white/10 hover:bg-white/[0.01]'
                  }`}
                  id={`timeline-node-${index}`}
                >
                  {/* Left accent border color bar */}
                  <div 
                    className={`absolute bottom-0 top-0 w-1 transition-all duration-300 ${
                      isActive ? 'bg-primary-orange opacity-100' : 'bg-transparent opacity-0 group-hover:opacity-30 group-hover:bg-white'
                    } ${isRtl ? 'right-0 rounded-r-2xl' : 'left-0 rounded-l-2xl'}`}
                  />

                  {/* Icon badge */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all ${
                    isActive ? 'bg-primary-orange text-brand-bg shadow-md shadow-primary-orange/20' : 'bg-white/5 text-white/50 border-white/5'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Body text details */}
                  <div className="flex-1 text-right" dir={t.dir}>
                    <div className="flex items-center gap-2 mb-1 justify-start">
                      <h3 className={`text-base font-bold font-cairo transition-colors ${isActive ? 'text-primary-orange' : 'text-white/80 group-hover:text-white'}`}>
                        {isRtl ? step.titleAr : step.titleEn}
                      </h3>
                      <span className="text-[9px] px-2 py-0.5 rounded-full border border-white/10 text-white/40 font-mono">
                        {isRtl ? step.tagAr : step.tagEn}
                      </span>
                    </div>
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                      {isRtl ? step.descAr : step.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* COLUMN 2: HIGH FIDELITY CURRENT STEP PREVIEW (5 COLS on big screens) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="glass-panel text-right rounded-3xl p-6 border-white/10 glow-orange relative overflow-hidden" dir={t.dir}>
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary-orange/50 to-transparent" />
              
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-primary-orange flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-primary-orange" />
                  {isRtl ? 'شاشة الإخراج الذكية' : 'Live Output Board'}
                </span>
                <span className="text-[11px] text-white/40 font-semibold flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {isRtl ? 'مستند نشط' : 'Active draft'}
                </span>
              </div>

              {/* Dynamic Step visual content */}
              <div className="space-y-4 min-h-[160px] flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1 justify-start">
                  <div className="w-2 h-2 rounded-full bg-primary-orange animate-ping" />
                  <h4 className="text-sm font-bold text-white">
                    {isRtl ? workflowSteps[activeNode].preview.titleAr : workflowSteps[activeNode].preview.titleEn}
                  </h4>
                </div>

                <div className="bg-[#0B0B0F] p-4 rounded-xl border border-white/5 font-mono text-xs text-white/80 leading-relaxed text-center shadow-inner select-none">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1 mb-2 text-[10px] text-white/40">
                    <span>SADA_ENGINE_STREAM_V4</span>
                    <span>MD5_OK</span>
                  </div>
                  <p className="font-cairo text-right leading-relaxed italic text-bone">
                    {isRtl ? workflowSteps[activeNode].preview.snippetAr : workflowSteps[activeNode].preview.snippetEn}
                  </p>
                </div>

                <div className="bg-primary-orange/5 p-3 rounded-lg border border-primary-orange/10 flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-primary-orange shrink-0 mt-0.5" />
                  <p className="text-[11px] text-primary-orange/90 leading-relaxed">
                    {isRtl 
                      ? 'صدى يتكفل ببث هذه المخرجات تلقائياً وتصديرها بالمعايير الفلكية لأقوى منصات صناع المحتوى.'
                      : 'These items are instantly cached and formatted using custom CSS/HTML, perfect for modern digital engines.'}
                  </p>
                </div>
              </div>

              {/* Graphical Sound Wave Generator inside preview card */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-[11px] text-white/40 font-mono mb-2">
                  <span>SPECTRUM_LEVEL</span>
                  <span>{activeNode * 16 + 20}% SCALE</span>
                </div>
                <div className="flex gap-1 items-end h-6 justify-center">
                  {[...Array(24)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-primary-orange rounded-full transition-all duration-300 h-1"
                      style={{
                        height: `${Math.max(15, Math.floor(Math.sin((i + activeNode * 3)) * 40 + 50))}%`,
                        width: '4px',
                        opacity: 0.15 + (i / 24) * 0.75
                      }}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
