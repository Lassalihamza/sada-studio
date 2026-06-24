import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import {
  Music,
  Youtube,
  Rss,
  Sparkles,
  X,
  Link2,
  Loader2,
  CheckCircle,
  Clock,
} from 'lucide-react';

export const QuickActionsGrid: React.FC = () => {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();

  const [modalType, setModalType] = useState<'youtube' | 'soon' | null>(null);
  const [soonLabel, setSoonLabel] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [langSelection, setLangSelection] = useState<'ar' | 'en'>('ar');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const closeModal = () => {
    setModalType(null);
    setUrlInput('');
    setLoading(false);
    setSuccess(false);
    setSoonLabel('');
  };

  const actions = [
    {
      id: 'upload-audio',
      icon: <Music className="w-6 h-6 text-[#FF7A00]" />,
      title: isRtl ? 'رفع ملف صوتي' : 'Upload Audio File',
      bullets: isRtl
        ? ['يدعم MP3 و WAV و M4A', 'حتى 50 ميجابايت للملف', 'رفع مباشر وآمن']
        : ['Supports MP3, WAV, M4A', 'Up to 50 MB per file', 'Direct secure upload'],
      onClick: () => navigate('/dashboard/upload'),
    },
    {
      id: 'import-youtube',
      icon: <Youtube className="w-6 h-6 text-red-500" />,
      title: isRtl ? 'استيراد من YouTube' : 'Import from YouTube',
      bullets: isRtl
        ? ['الصق رابط الفيديو أو البودكاست', 'نستخرج الصوت تلقائياً', 'يعمل مع روابط عامة']
        : ['Paste any YouTube video link', 'Audio extracted automatically', 'Works with public videos'],
      onClick: () => setModalType('youtube'),
    },
    {
      id: 'import-rss',
      icon: <Rss className="w-6 h-6 text-amber-500" />,
      title: isRtl ? 'استيراد من RSS' : 'Import from RSS',
      bullets: isRtl
        ? ['استيراد أي بودكاست من خلاصة RSS', 'اختر الحلقة التي تريدها', 'يدعم جميع منصات البودكاست']
        : ['Import any podcast via RSS feed', 'Pick the episode you want', 'Supports all podcast platforms'],
      onClick: () => {
        setSoonLabel(isRtl ? 'استيراد من RSS' : 'Import from RSS');
        setModalType('soon');
      },
    },
    {
      id: 'generate-ai',
      icon: <Sparkles className="w-6 h-6 text-[#A078FF]" />,
      title: isRtl ? 'توليد بالذكاء الاصطناعي' : 'Generate with AI',
      bullets: isRtl
        ? ['أدخل موضوعاً وسيكتب صدى النص', 'مناسب للحلقات المخططة مسبقاً', 'ينتج محتوى جاهزاً للنشر']
        : ['Enter a topic, Sada writes the script', 'Great for pre-planned episodes', 'Ready-to-publish output'],
      onClick: () => {
        setSoonLabel(isRtl ? 'التوليد بالذكاء الاصطناعي' : 'AI Generation');
        setModalType('soon');
      },
    },
  ];

  const handleYouTubeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    const isYoutube = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/.test(urlInput);
    if (!isYoutube) {
      alert(isRtl ? 'الرجاء إدخال رابط يوتيوب صحيح.' : 'Please enter a valid YouTube link.');
      return;
    }
    setLoading(true);
    // placeholder — الـ backend غير جاهز بعد
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <>
      <div className="quick-actions-grid" id="quick-actions-wrapper">
        {actions.map((act) => (
          <button
            key={act.id}
            onClick={act.onClick}
            className="quick-action-card text-right"
            id={`action-${act.id}`}
          >
            <div className="quick-action-icon-wrapper">{act.icon}</div>
            <div className="space-y-2">
              <h3 className="quick-action-title">{act.title}</h3>
              <ul className="space-y-1">
                {act.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="mt-[3px] w-1 h-1 rounded-full bg-[#FF7A00]/60 shrink-0" />
                    <span className="quick-action-desc leading-snug">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {modalType && (
        <div className="modal-overlay" onClick={closeModal} id="common-modal-overlay">
          <div
            className="modal-card select-none"
            onClick={(e) => e.stopPropagation()}
            id={`modal-${modalType}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                {modalType === 'youtube' && <Youtube className="w-5 h-5 text-red-500" />}
                {modalType === 'soon' && <Clock className="w-5 h-5 text-amber-400" />}
                {modalType === 'youtube'
                  ? (isRtl ? 'استيراد من يوتيوب' : 'Import from YouTube')
                  : soonLabel}
              </h4>
              <button
                onClick={closeModal}
                className="p-1 hover:bg-white/5 rounded-lg text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* قريباً */}
            {modalType === 'soon' && (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Clock className="w-7 h-7 text-amber-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-base mb-1">
                    {isRtl ? 'قريباً' : 'Coming Soon'}
                  </p>
                  <p className="text-white/40 text-xs max-w-xs">
                    {isRtl
                      ? `ميزة "${soonLabel}" قيد التطوير وستكون متاحة قريباً.`
                      : `"${soonLabel}" is under development and will be available soon.`}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="mt-2 px-6 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-colors"
                >
                  {isRtl ? 'حسناً' : 'Got it'}
                </button>
              </div>
            )}

            {/* YouTube */}
            {modalType === 'youtube' && !success && (
              <form onSubmit={handleYouTubeSubmit} className="space-y-4">
                <div className="flex flex-col gap-1 w-full text-right">
                  <label className="text-xs text-white/40">
                    {isRtl ? 'رابط الفيديو من يوتيوب' : 'YouTube Video Link'}
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      required
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="w-full h-11 pl-4 pr-10 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-[#FF7A00]"
                      dir="ltr"
                    />
                    <Link2 className="absolute right-3.5 top-3 w-5 h-5 text-white/30" />
                  </div>
                </div>

                <div className="flex items-center gap-4 h-11 px-4 rounded-xl bg-white/[0.03]">
                  <span className="text-xs text-white/40">
                    {isRtl ? 'لغة المحتوى:' : 'Content language:'}
                  </span>
                  {(['ar', 'en'] as const).map((l) => (
                    <label key={l} className="flex items-center gap-1.5 text-xs text-white/80 cursor-pointer">
                      <input
                        type="radio"
                        checked={langSelection === l}
                        onChange={() => setLangSelection(l)}
                        className="accent-[#FF7A00]"
                      />
                      <span>{l === 'ar' ? (isRtl ? 'العربية' : 'Arabic') : (isRtl ? 'الإنجليزية' : 'English')}</span>
                    </label>
                  ))}
                </div>

                {/* إشعار أن الميزة قيد التطوير */}
                <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 text-xs text-amber-400/80 text-center">
                  {isRtl
                    ? 'هذه الميزة قيد التطوير — سيتم إشعارك عند اكتمالها.'
                    : 'This feature is under development — you will be notified when ready.'}
                </div>

                <button
                  type="submit"
                  disabled={loading || success}
                  className="w-full h-11 rounded-xl bg-[#FF7A00] text-[#0B0B0F] font-semibold text-sm hover:bg-[#FF7A00]/95 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {loading
                      ? (isRtl ? 'جاري المعالجة...' : 'Processing...')
                      : (isRtl ? 'استيراد الحلقة' : 'Import Episode')}
                  </span>
                </button>
              </form>
            )}

            {modalType === 'youtube' && success && (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-emerald-400" />
                </div>
                <p className="text-white font-bold">
                  {isRtl ? 'سيتم إشعارك عند الإطلاق!' : 'You will be notified at launch!'}
                </p>
                <button
                  onClick={closeModal}
                  className="px-6 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold"
                >
                  {isRtl ? 'إغلاق' : 'Close'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default QuickActionsGrid;