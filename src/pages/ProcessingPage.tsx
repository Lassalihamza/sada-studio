import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase/client';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Check, AudioLines, Activity } from 'lucide-react';

const steps = [
  { id: 'transcribe', icon: '🎙', labelAr: 'تحويل الصوت إلى نص',     labelEn: 'Transcribing Audio' },
  { id: 'summary',   icon: '✨', labelAr: 'توليد الملخص الذكي',      labelEn: 'Generating Summary' },
  { id: 'quotes',    icon: '💬', labelAr: 'استخراج أبرز الاقتباسات', labelEn: 'Extracting Quotes' },
  { id: 'social',    icon: '📱', labelAr: 'إنشاء محتوى التواصل',     labelEn: 'Drafting Social Content' },
  { id: 'package',   icon: '🚀', labelAr: 'تجهيز الحزمة النهائية',   labelEn: 'Wrapping Up' },
];

// processing_step من DB → أي steps تُعتبر مكتملة
const STEP_PROGRESS: Record<string, string[]> = {
  transcribe: [],
  summary:    ['transcribe'],
  completed:  ['transcribe', 'summary', 'quotes', 'social', 'package'],
};

const TIMEOUT_MS = 4 * 60 * 1000;

export const ProcessingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isRtl } = useLanguage();

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isDoneGlobal, setIsDoneGlobal] = useState(false);
  const [realError, setRealError] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);
  const hasRun = useRef(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopPolling = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  };

  // Polling — يراقب حالة المشروع في DB كل 4 ثواني
  const startPolling = () => {
    stopPolling();
    pollingRef.current = setInterval(async () => {
      const { data } = await supabase
        .from('projects')
        .select('status, processing_step, error_message')
        .eq('id', id)
        .single();

      if (!data) return;

      if (data.status === 'completed') {
        stopPolling();
        setCompletedSteps(steps.map((s) => s.id));
        setIsDoneGlobal(true);
        setTimeout(() => navigate(`/dashboard/results/${id}`), 1500);
        return;
      }

      if (data.status === 'failed') {
        stopPolling();
        setRealError(
          isRtl
            ? `فشلت المعالجة: ${data.error_message ?? 'خطأ غير معروف'}`
            : `Processing failed: ${data.error_message ?? 'Unknown error'}`
        );
        return;
      }

      // تحديث الـ steps البصرية بناءً على processing_step الحقيقي
      if (data.processing_step) {
        const done = STEP_PROGRESS[data.processing_step] ?? [];
        setCompletedSteps(done);
        const nextIdx = done.length < steps.length ? done.length : steps.length - 1;
        setActiveStepIndex(nextIdx);
      }
    }, 4000);
  };

  const runPipeline = async () => {
    setRealError(null);
    setIsRetrying(false);
    setCompletedSteps([]);
    setActiveStepIndex(0);
    setIsDoneGlobal(false);

    const timeoutId = setTimeout(() => {
      stopPolling();
      setRealError(
        isRtl
          ? 'استغرقت المعالجة وقتاً طويلاً. تحقق من اتصالك وحاول مجدداً.'
          : 'Processing took too long. Check your connection and try again.'
      );
      supabase
        .from('projects')
        .update({ status: 'failed', error_message: 'Processing timeout' })
        .eq('id', id);
    }, TIMEOUT_MS);

    try {
      const { data: projectData, error: fetchError } = await supabase
        .from('projects')
        .select('audio_file_path')
        .eq('id', id)
        .single();

      if (fetchError || !projectData?.audio_file_path) {
        clearTimeout(timeoutId);
        setRealError(
          isRtl
            ? 'لم يتم العثور على الملف الصوتي.'
            : 'Audio file not found.'
        );
        return;
      }

      // نبدأ الـ polling قبل استدعاء الـ Edge Function
      startPolling();

      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: { projectId: id, audioPath: projectData.audio_file_path },
      });

      clearTimeout(timeoutId);
      stopPolling();

      if (error || !data?.success) {
        await supabase
          .from('projects')
          .update({ status: 'failed', error_message: error?.message ?? 'Unknown error' })
          .eq('id', id);
        setRealError(
          isRtl
            ? 'حدث خطأ أثناء المعالجة. حاول مجدداً.'
            : 'An error occurred. Please try again.'
        );
        return;
      }

      setCompletedSteps(steps.map((s) => s.id));
      setIsDoneGlobal(true);
      setTimeout(() => navigate(`/dashboard/results/${id}`), 1500);

    } catch (err) {
      clearTimeout(timeoutId);
      stopPolling();
      await supabase
        .from('projects')
        .update({ status: 'failed', error_message: 'Unexpected error' })
        .eq('id', id);
      setRealError(
        isRtl
          ? 'حدث خطأ غير متوقع. حاول مجدداً.'
          : 'An unexpected error occurred. Please try again.'
      );
    }
  };

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    runPipeline();
    return () => stopPolling();
  }, [id]);

  const handleRetry = async () => {
    setIsRetrying(true);
    hasRun.current = false;
    await supabase
      .from('projects')
      .update({ status: 'processing', error_message: null })
      .eq('id', id);
    runPipeline();
  };

  return (
    <div
      className="min-h-screen bg-[#0B0B0F] text-[#F2EDE6] font-cairo flex flex-col relative overflow-x-hidden selection:bg-[#FF7A00]/20"
      style={{ direction: isRtl ? 'rtl' : 'ltr' }}
    >
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-[20%] left-[20%] w-[450px] h-[450px] rounded-full bg-[#FF7A00]/[0.03] blur-[150px] animate-pulse"
          style={{ animationDuration: '6s' }}
        />
      </div>

      <header className="relative z-30 select-none border-b border-white/5 h-16 bg-[#0B0B0F]/50 backdrop-blur-md px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FF7A00] flex items-center justify-center shrink-0">
            <AudioLines className="w-5 h-5 text-black" />
          </div>
          <span className="text-sm font-extrabold text-white">
            {isRtl ? 'صدى صوت استوديو' : 'Sada Studio'}
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-white/40">
          <span>{isRtl ? 'مستند الجلسة:' : 'Session ID:'}</span>
          <span className="bg-white/5 px-2.5 py-1 rounded border border-white/5 text-[#FF7A00]">{id}</span>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 md:p-12 relative z-10 flex flex-col justify-center items-center select-none">
        <div className="text-center max-w-lg mb-10">
          <div className="relative inline-flex items-center justify-center mb-4">
            <div className="absolute inset-0 rounded-full border border-[#FF7A00]/25 animate-ping opacity-30" />
            <div className="w-16 h-16 rounded-full backdrop-blur-xl border border-[#FF7A00]/40 flex items-center justify-center relative">
              <Zap className={`w-7 h-7 text-[#FF7A00] ${!realError && !isDoneGlobal ? 'animate-pulse' : ''}`} />
            </div>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white mb-2 leading-relaxed">
            {realError
              ? (isRtl ? 'حدث خطأ' : 'Something went wrong')
              : isDoneGlobal
              ? (isRtl ? 'اكتملت المعالجة بنجاح!' : 'Done!')
              : (isRtl ? 'صدى يصنع السحر لحلقة صوتك...' : 'Sada is brewing magic...')}
          </h1>
          <p className="text-xs md:text-sm text-white/50">
            {realError
              ? realError
              : isDoneGlobal
              ? (isRtl ? 'مستنداتك جاهزة فوراً.' : 'Your content is ready.')
              : (isRtl ? steps[activeStepIndex].labelAr : steps[activeStepIndex].labelEn)}
          </p>
        </div>

        <div className="w-full bg-[#0F0F14]/40 border border-white/5 rounded-3xl p-5 md:p-8 flex flex-col gap-4 relative overflow-hidden backdrop-blur-xl">
          {steps.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.id);
            const isActive = activeStepIndex === idx && !isDoneGlobal && !realError;
            return (
              <div
                key={step.id}
                className={`flex items-center justify-between gap-4 p-4 rounded-xl border transition-all duration-300 ${
                  isCompleted
                    ? 'border-emerald-500/10 bg-emerald-500/[0.02]'
                    : isActive
                    ? 'border-[#FF7A00]/30 bg-[#FF7A00]/[0.04]'
                    : 'border-white/5 bg-white/[0.01] opacity-40'
                }`}
              >
                <div className="flex items-center gap-4">
                  {isCompleted ? (
                    <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Check className="w-4 h-4" />
                    </div>
                  ) : isActive ? (
                    <div className="w-8 h-8 rounded-full bg-[#FF7A00]/15 border border-[#FF7A00]/40 flex items-center justify-center relative">
                      <div className="absolute inset-0 rounded-full border border-[#FF7A00]/20 animate-spin" style={{ animationDuration: '2s' }} />
                      <span className="text-base">{step.icon}</span>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center opacity-40">
                      <span className="text-base grayscale">{step.icon}</span>
                    </div>
                  )}
                  <span className={`text-xs md:text-sm font-semibold ${isActive ? 'text-white' : isCompleted ? 'text-emerald-400/80' : 'text-white/40'}`}>
                    {isRtl ? step.labelAr : step.labelEn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {realError && (
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
            <Button variant="primary" onClick={handleRetry} loading={isRetrying}>
              {isRtl ? '↺ إعادة المحاولة' : '↺ Try Again'}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard')}>
              {isRtl ? 'العودة للداشبورد' : 'Back to Dashboard'}
            </Button>
          </div>
        )}

        <div className="w-full mt-10 text-center relative z-20 h-14">
          <AnimatePresence>
            {isDoneGlobal && (
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="inline-flex flex-col items-center gap-2"
              >
                <Button
                  variant="primary"
                  onClick={() => navigate(`/dashboard/results/${id}`)}
                  className="px-8 min-h-[48px] flex items-center gap-2"
                >
                  <span>{isRtl ? 'عرض النتائج ←' : 'View Results ←'}</span>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="relative z-30 select-none h-14 border-t border-white/5 bg-[#07070A]/90 backdrop-blur-md px-6 flex items-center justify-center font-mono text-[10px] mt-auto">
        <div className="flex items-center gap-2 text-white/55">
          <Activity className="w-3.5 h-3.5 text-[#FF7A00] animate-pulse" />
          <span>{isRtl ? 'بصمة صدى التلقائية تعمل حالياً...' : 'Sada engine operating...'}</span>
        </div>
      </footer>
    </div>
  );
};

export default ProcessingPage;