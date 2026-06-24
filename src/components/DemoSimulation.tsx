import { useState, useEffect } from 'react';
import { TranslationDict } from '../types';
import Waveform from './Waveform';
import { Play, RotateCcw, CheckCircle2, ChevronRight, FileAudio, Users, Quote, Linkedin, Instagram, Sparkles, AlertCircle } from 'lucide-react';

interface DemoSimulationProps {
  t: TranslationDict;
}

export default function DemoSimulation({ t }: DemoSimulationProps) {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: upload, 1: processing, 2: transcript, 3: insights & quotes, 4: social posts
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeSubtext, setActiveSubtext] = useState<string>('');

  // Loop simulation or advance based on stage
  useEffect(() => {
    if (!isPlaying) return;

    let timer: any;
    if (currentStep === 0) {
      // Upload step progress
      setProgress(0);
      setActiveSubtext(t.simulator.uploadSub);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setCurrentStep(1);
            return 100;
          }
          return prev + 8;
        });
      }, 120);
      return () => clearInterval(interval);
    } else if (currentStep === 1) {
      // Processing state
      setProgress(0);
      setActiveSubtext(t.simulator.analyzingText);
      const phases = [
        { text: t.simulator.analyzingText, threshold: 33 },
        { text: t.simulator.generatingText, threshold: 66 },
        { text: t.simulator.processingText, threshold: 100 }
      ];

      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 5;
          const currentPhase = phases.find(p => next <= p.threshold) || phases[phases.length - 1];
          setActiveSubtext(currentPhase.text);

          if (next >= 100) {
            clearInterval(interval);
            setCurrentStep(2);
            return 100;
          }
          return next;
        });
      }, 150);
      return () => clearInterval(interval);
    } else if (currentStep === 2) {
      // Transcript is shown (hold for 4000ms, then go to insights)
      timer = setTimeout(() => {
        setCurrentStep(3);
      }, 4000);
    } else if (currentStep === 3) {
      // Insights & Quotes shown (hold for 4500ms, then go to social)
      timer = setTimeout(() => {
        setCurrentStep(4);
      }, 4500);
    } else if (currentStep === 4) {
      // Social posts shown (hold for 5000ms, then loop back or stop depends on play state)
      timer = setTimeout(() => {
        setCurrentStep(0);
      }, 5500);
    }

    return () => clearTimeout(timer);
  }, [currentStep, isPlaying, t]);

  const stepsList = [
    { title: t.dir === 'rtl' ? '١. الرفع' : '1. Upload', icon: FileAudio },
    { title: t.dir === 'rtl' ? '٢. التحليل' : '2. Parsing', icon: Sparkles },
    { title: t.dir === 'rtl' ? '٣. التدوين' : '3. Script', icon: Users },
    { title: t.dir === 'rtl' ? '٤. الاقتباس' : '4. Quotes', icon: Quote },
    { title: t.dir === 'rtl' ? '٥. النشر' : '5. Social', icon: Linkedin },
  ];

  return (
    <div id="demo-simulation-card" className="w-full relative glass-panel rounded-3xl p-6 glow-orange overflow-hidden border border-white/10 flex flex-col justify-between min-h-[460px] animate-float">
      {/* Decorative Shimmer Ray over the card */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-orange to-transparent opacity-80" />
      
      {/* Live AI Status Bar */}
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-orange"></span>
          </span>
          <span className="text-xs font-mono text-primary-orange/90 tracking-wide font-medium uppercase">
            {t.hero.liveLabel}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-md hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
            id="simulation-toggle-play"
          >
            {isPlaying ? (
              <span className="block w-2.5 h-2.5 bg-primary-orange rounded-sm animate-pulse" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            onClick={() => {
              setCurrentStep(0);
              setProgress(0);
            }}
            className="p-1.5 rounded-md hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            title="Reset"
            id="simulation-reset-btn"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Manual steps selector */}
      <div className="grid grid-cols-5 gap-1 text-center bg-white/5 p-1 rounded-xl mb-4 text-[11px] font-medium" id="simulation-manual-steps">
        {stepsList.map((step, idx) => {
          const Icon = step.icon;
          const isActive = currentStep === idx;
          const isDone = currentStep > idx;
          return (
            <button
              key={idx}
              onClick={() => {
                setCurrentStep(idx);
                setProgress(idx === 0 || idx === 1 ? 40 : 100);
              }}
              className={`flex flex-col items-center gap-1 py-1.5 px-1 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-primary-orange text-[#0B0B0F] shadow-lg shadow-primary-orange/20 font-bold scale-[1.03]' 
                  : isDone
                    ? 'text-primary-orange bg-primary-orange/10 font-bold'
                    : 'text-white/40 hover:text-white/70'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[9px] font-sans truncate">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* STAGE CONTAINER WITH 400ms TRANSITIONS */}
      <div className="flex-1 flex flex-col justify-center min-h-[290px] relative">
        
        {/* SCANNING LINE ELEMENT FOR PROCESSING STATE */}
        {currentStep === 1 && (
          <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-b from-primary-orange/40 to-transparent w-full z-10 scan-bar" />
        )}

        {/* STEP 0: UPLOAD AND FILE SELECTION */}
        {currentStep === 0 && (
          <div className="flex flex-col items-center justify-center text-center py-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20 mb-4 animate-pulse">
              <FileAudio className="w-8 h-8 text-primary-orange" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">{t.simulator.uploadTitle}</h3>
            <p className="text-xs text-white/50 px-4 mb-4">{activeSubtext}</p>
            
            {/* Progress Bar */}
            <div className="w-full max-w-xs bg-white/5 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-primary-orange h-full rounded-full transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="text-[11px] font-mono text-primary-orange/80 bg-primary-orange/5 px-2.5 py-1 rounded-full border border-primary-orange/10">
              {t.simulator.fileLabel} ({progress}%)
            </div>
          </div>
        )}

        {/* STEP 1: PARSING / PROCESSING SPEECH */}
        {currentStep === 1 && (
          <div className="flex flex-col justify-center items-center py-6 text-center animate-fadeIn">
            <div className="w-full max-w-xs mb-6">
              <Waveform isPlaying={true} speedMultiplier={1.8} color="bg-primary-orange" />
            </div>
            <h3 className="text-base font-semibold text-primary-orange animate-pulse flex items-center gap-1.5 justify-center">
              <Sparkles className="w-4 h-4" />
              {activeSubtext}
            </h3>
            <p className="text-xs text-white/40 mt-2">
              {t.dir === 'rtl' ? 'يتم استخدام محرك الذكاء الاصطناعي السحابي فائق السرعة...' : 'Compiling AI audio embeddings on server v4...'}
            </p>
            
            {/* Round loading ring */}
            <div className="relative w-14 h-14 mt-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-white/5" />
              <div 
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-orange animate-spin"
                style={{ animationDuration: '0.8s' }}
              />
              <span className="text-xs font-mono font-bold text-white">{progress}%</span>
            </div>
          </div>
        )}

        {/* STEP 2: TRANSCRIPT REVEAL */}
        {currentStep === 2 && (
          <div className="flex flex-col h-full justify-start text-right animate-fadeIn p-2" dir={t.dir}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-white/90 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {t.simulator.transcriptTitle}
              </h4>
              <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                {t.simulator.accuraryBadge}
              </span>
            </div>

            {/* Simulated chat-like script dialogue */}
            <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1 text-xs font-sans leading-relaxed">
              <div className="bg-white/5 p-3 rounded-2xl rounded-tr-none border border-white/5 animate-fadeIn">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-primary-orange flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-primary-orange/20 flex items-center justify-center text-[9px] text-primary-orange">س</span>
                    {t.dir === 'rtl' ? 'سارة (مضيفة)' : 'Sarah (Host)'}
                  </span>
                  <span className="text-[10px] text-white/30 font-mono">00:12</span>
                </div>
                <p className="text-white/80 leading-relaxed font-cairo">
                  {t.dir === 'rtl' 
                    ? 'أهلاً بكم في بودكاست ريادة. ضيفنا اليوم أحمد سطر في قصة ملهمة جداً لشركة ناشئة... أحمد، البدايات لم تكن مفروشة بالورود، أليس كذلك؟' 
                    : 'Welcome to Venture pod. Today our guest is Ahmed in a highly inspiring story of start-up struggle... Ahmed, beginnings are never rosy, right?'}
                </p>
              </div>

              <div className={`bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5 animate-fadeIn`} style={{ animationDelay: '1000ms' }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-copper flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-copper/20 flex items-center justify-center text-[9px] text-copper">أ</span>
                    {t.dir === 'rtl' ? 'أحمد (مؤسس)' : 'Ahmed (Founder)'}
                  </span>
                  <span className="text-[10px] text-white/30 font-mono">00:35</span>
                </div>
                <p className="text-white/80 leading-relaxed font-cairo">
                  {t.dir === 'rtl' 
                    ? 'أهلاً سارة. هذا حقيقي تماماً، لقد رُفضنا من ١٥ مستثمراً في أول شهرين، واقتربت ميزانيتنا من الصفر مراراً قبل إطلاق النموذج الأول!' 
                    : 'Hi Sarah. Extremely true. We got rejected by 15 angel investors in the first two months, and our balance was literally zero before shipping v1!'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: INSIGHTS & NESTED QUOTE CARDS WITH ECHO RING */}
        {currentStep === 3 && (
          <div className="flex flex-col h-full justify-start text-right animate-fadeIn p-2" dir={t.dir}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-white/90 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary-orange" />
                {t.simulator.insightsTitle}
              </h4>
              <span className="text-[10px] font-mono text-primary-orange bg-primary-orange/10 px-2 py-0.5 rounded border border-primary-orange/15">
                {t.simulator.speedBadge}
              </span>
            </div>

            {/* Quick Insights List */}
            <div className="space-y-2 mb-4 text-xs">
              <div className="bg-white/5 p-2 px-3 rounded-lg border border-white/5 flex items-start gap-2">
                <span className="text-primary-orange mt-0.5">🧠</span>
                <p className="text-white/70">
                  {t.dir === 'rtl' 
                    ? 'أهمية المرونة التكتيكية: الاستماع للمستخدمين الأوائل قبل التمسك برأي الممولين.' 
                    : 'Tactical Agility: Prioritize active customer listening over rigid VC directives.'}
                </p>
              </div>
              <div className="bg-white/5 p-2 px-3 rounded-lg border border-white/5 flex items-start gap-2">
                <span className="text-primary-orange mt-0.5">💡</span>
                <p className="text-white/70">
                  {t.dir === 'rtl' 
                    ? 'بناء الفريق المتماسك فاق أهمية الميزانية بـ ١٠ مرات في مراحل النمو الحرجة.' 
                    : 'Team Cohesion outvalued runway preservation 10x during crucial seed phases.'}
                </p>
              </div>
            </div>

            {/* Beautiful Quote Card with Multi-pulse Echo Rings */}
            <div className="echo-ring-container relative cursor-pointer group bg-gradient-to-r from-primary-orange/10 to-transparent p-4 rounded-xl border border-primary-orange/20">
              {/* Dynamic Echo Rings on Hover */}
              <div className="echo-ring echo-ring-1" />
              <div className="echo-ring echo-ring-2" />
              <div className="echo-ring echo-ring-3" />
              
              <div className="flex justify-between items-start mb-1">
                <Quote className="w-6 h-6 text-primary-orange opacity-40 shrink-0" />
                <span className="text-[10px] font-mono text-primary-orange uppercase font-bold">{t.simulator.quoteTitle}</span>
              </div>
              
              <p className="text-white italic leading-relaxed text-xs pr-2 font-serif text-center font-cairo">
                {t.dir === 'rtl'
                  ? '«الفشل ليس نهاية الطريق، بل خارطة لطريق أوضح.»'
                  : '“Failure is not the finish line, but a clearer map pointing forward.”'}
              </p>
              <div className="text-center mt-2">
                <span className="text-[10px] text-white/50">
                  — {t.dir === 'rtl' ? 'الحلقة ١٤٧، أحمد' : 'Episode 147, Ahmed'}
                </span>
              </div>
              
              {/* Tooltip hint in card bottom */}
              <div className="absolute bottom-1 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[8px] text-primary-orange uppercase font-bold font-mono tracking-wider">
                {t.dir === 'rtl' ? 'hover للصدى ⚡' : 'hover for echo ⚡'}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SOCIAL MEDIA KITS (LINKEDIN & INSTAGRAM PREVIEW) */}
        {currentStep === 4 && (
          <div className="flex flex-col h-full justify-start text-right animate-fadeIn p-1" dir={t.dir}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-white/95 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary-orange" />
                {t.dir === 'rtl' ? 'حزمة النشر الاجتماعي الفورية' : 'Instant Social Campaign Pack'}
              </h4>
              <span className="text-[10px] font-mono text-orange-light bg-orange-light/10 px-2 py-0.5 rounded border border-orange-light/15">
                {t.simulator.languagesBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* LinkedIn Showcase */}
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-white/5 pb-1.5 mb-1.5">
                  <span className="text-[10px] text-[#0A66C2] font-semibold flex items-center gap-1">
                    <Linkedin className="w-3.5 h-3.5 fill-[#0A66C2] stroke-none" />
                    {t.simulator.linkedinTitle}
                  </span>
                  <span className="text-[8px] text-white/40 font-mono">512 chars</span>
                </div>
                <p className="text-[11px] text-white/80 leading-relaxed truncate-3-lines font-cairo">
                  {t.dir === 'rtl'
                    ? '🔥 رُفضنا من ١٥ مستثمراً ولكن لم نتوقف! في حلقتنا الأخيرة من بودكاست حكايا الريادة، كشفنا خبايا الأيام الصعبة للشركات الناشئة...'
                    : '🔥 We were rejected by 15 angel investors, but we never stopped! In our latest episode of Venture Tales, we exposed the unseen struggles...'}
                </p>
                <div className="mt-2 text-right">
                  <span className="text-[9px] bg-[#0A66C2]/15 text-[#0A66C2] px-2 py-0.5 rounded font-mono font-bold uppercase">
                    {t.dir === 'rtl' ? 'نسخ للمحافظة' : 'Copy'}
                  </span>
                </div>
              </div>

              {/* Instagram Graphic Showcase */}
              <div className="relative rounded-xl overflow-hidden p-3 flex flex-col justify-between min-h-[110px] bg-gradient-to-tr from-[#833AB4] via-[#FD1D1D] to-[#FCB045] border border-white/20 shadow-lg text-center" style={{ transform: 'rotate(0.5deg)' }}>
                <div className="absolute top-1 right-2 flex items-center gap-1 text-[8px] text-white/90 uppercase font-bold tracking-wide">
                  <Instagram className="w-3 h-3 text-white" />
                  {t.simulator.instagramTitle}
                </div>
                
                <div className="my-auto py-1.5 px-1">
                  <p className="text-[10px] leading-relaxed font-bold text-white drop-shadow font-cairo">
                    {t.dir === 'rtl'
                      ? '«رُفضنا من ١٥ مستثمراً... واقتربت ميزانيتنا من الصفر تماماً.»'
                      : '“We were rejected by 15 angel investors... and our balance was literally absolute zero.”'}
                  </p>
                  <span className="text-[8px] text-white/80 block mt-1">
                    #حكايا_الريادة #ريادة_الأعمال #صدى
                  </span>
                </div>
                
                <div className="text-[8px] text-white/95 bg-black/30 py-0.5 rounded uppercase font-bold font-mono">
                  {t.dir === 'rtl' ? 'تحميل كارت Instagram 📥' : 'Download Social Image 📥'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Decorative Wave Waveforms in bottom */}
      <div className="mt-4 border-t border-white/5 pt-3 flex items-center justify-between text-xs text-white/40 font-mono">
        <div className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary-orange" />
          <span>{currentStep === 4 ? (t.dir === 'rtl' ? 'جاهز!' : 'Ready!') : (t.dir === 'rtl' ? 'قيد العمل...' : 'Simulating...')}</span>
        </div>
        <div>
          <span>{stepsList[currentStep].title}</span>
        </div>
      </div>
    </div>
  );
}
