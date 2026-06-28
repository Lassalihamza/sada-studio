import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase/client';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatusBadge } from '../components/dashboard/StatusBadge';
import { CopyButton } from '../components/shared/CopyButton';
import { Button } from '../components/ui/Button';
import {
  FileText, Sparkles, Quote, Share2,
  Linkedin, Twitter, Instagram, Youtube,
  ArrowLeft, ArrowRight, Pencil, Check, X, Loader2,
  Languages,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectRow {
  id: string;
  title: string;
  status: string;
  language: string;
  created_at: string;
  word_count: number | null;
}

interface ContentRow {
  content_type: string;
  content: string;
  metadata: any;
}

// content_types التي تدعم الترجمة
const TRANSLATABLE_TABS = [1, 2, 3]; // Summary, Quotes, Social
const CONTENT_TYPES_FOR_TAB: Record<number, string[]> = {
  1: ['summary'],
  2: ['quotes'],
  3: ['linkedin_post', 'twitter_thread', 'instagram_caption', 'youtube_description'],
};
const TRANSLATED_SUFFIX = '_translated';

export const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isRtl } = useLanguage();
  const { user } = useAuth();

  const [project, setProject] = useState<ProjectRow | null>(null);
  const [content, setContent] = useState<Record<string, ContentRow>>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  // حالة التعديل
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // حالة الترجمة
  // showingTranslated[tabIndex] = true إذا كان التبويب يعرض النسخة المترجمة
  const [showingTranslated, setShowingTranslated] = useState<Record<number, boolean>>({});
  // translating[tabIndex] = true أثناء تحميل الترجمة
  const [translating, setTranslating] = useState<Record<number, boolean>>({});
  // translateError[tabIndex] = رسالة الخطأ
  const [translateError, setTranslateError] = useState<Record<number, string | null>>({});

  useEffect(() => {
    if (!id || !user) return;
    Promise.all([
      supabase
        .from('projects')
        .select('id, title, status, language, created_at, word_count')
        .eq('id', id)
        .eq('user_id', user.id)
        .single(),
      supabase
        .from('generated_content')
        .select('content_type, content, metadata')
        .eq('project_id', id)
        .eq('user_id', user.id),
    ]).then(([projectRes, contentRes]) => {
      setProject(projectRes.data as ProjectRow | null);
      const map: Record<string, ContentRow> = {};
      (contentRes.data ?? []).forEach((row: any) => { map[row.content_type] = row; });
      setContent(map);
      setLoading(false);
    });
  }, [id, user]);

  // ── منطق الترجمة ────────────────────────────────────────────────────────────
  const handleTranslate = useCallback(async (tabIndex: number) => {
    if (!id || !user || !project) return;

    // إذا كانت الترجمة موجودة مسبقاً في content state — نعرضها فوراً
    const typesForTab = CONTENT_TYPES_FOR_TAB[tabIndex] ?? [];
    const firstType = typesForTab[0];
    const translatedKey = firstType + TRANSLATED_SUFFIX;

    if (content[translatedKey]) {
      setShowingTranslated((prev) => ({ ...prev, [tabIndex]: true }));
      return;
    }

    // تحديد لغة الترجمة المستهدفة
    // إذا كان المشروع عربي → نترجم للإنجليزية، والعكس
    const targetLang = project.language === 'ar' ? 'en' : 'ar';

    setTranslating((prev) => ({ ...prev, [tabIndex]: true }));
    setTranslateError((prev) => ({ ...prev, [tabIndex]: null }));

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      // نترجم كل content_type في هذا التبويب
      const results: Record<string, ContentRow> = {};

      for (const contentType of typesForTab) {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/translate-content`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ projectId: id, contentType, targetLang }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || 'فشل الترجمة');
        }

        const translatedType = contentType + TRANSLATED_SUFFIX;
        results[translatedType] = {
          content_type: translatedType,
          content: data.content,
          metadata: data.metadata ?? null,
        };
      }

      // حفظ النتائج في الـ state
      setContent((prev) => ({ ...prev, ...results }));
      setShowingTranslated((prev) => ({ ...prev, [tabIndex]: true }));

    } catch (err: any) {
      setTranslateError((prev) => ({ ...prev, [tabIndex]: err.message ?? 'خطأ في الترجمة' }));
    } finally {
      setTranslating((prev) => ({ ...prev, [tabIndex]: false }));
    }
  }, [id, user, project, content]);

  const toggleTranslation = useCallback((tabIndex: number) => {
    if (showingTranslated[tabIndex]) {
      setShowingTranslated((prev) => ({ ...prev, [tabIndex]: false }));
    } else {
      handleTranslate(tabIndex);
    }
  }, [showingTranslated, handleTranslate]);

  // helper: يجلب المحتوى الصحيح (أصلي أو مترجم) لـ content_type معين
  const getContent = useCallback((baseType: string, tabIndex: number): ContentRow | undefined => {
    if (showingTranslated[tabIndex]) {
      return content[baseType + TRANSLATED_SUFFIX] ?? content[baseType];
    }
    return content[baseType];
  }, [content, showingTranslated]);

  // ── تعديل النص ──────────────────────────────────────────────────────────────
  const startEditing = () => {
    setEditedText(content.transcript?.content ?? '');
    setSaveError(null);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditedText('');
    setSaveError(null);
  };

  const saveTranscript = async () => {
    if (!id || !user) return;
    setIsSaving(true);
    setSaveError(null);

    const { error } = await supabase
      .from('generated_content')
      .update({ content: editedText })
      .eq('project_id', id)
      .eq('user_id', user.id)
      .eq('content_type', 'transcript');

    if (error) {
      setSaveError(isRtl ? 'فشل الحفظ. حاول مجدداً.' : 'Save failed. Please try again.');
      setIsSaving(false);
      return;
    }

    setContent((prev) => ({
      ...prev,
      transcript: { ...prev.transcript, content: editedText },
    }));
    setIsSaving(false);
    setIsEditing(false);
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="w-10 h-10 rounded-full border-2 border-[#FF7A00]/20 border-t-[#FF7A00] animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!project) {
    return (
      <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-center">
          <p className="text-white/50 text-sm">
            {isRtl ? 'هذا المشروع غير موجود أو لا تملك صلاحية الوصول إليه.' : 'This project was not found.'}
          </p>
          <Button variant="secondary" onClick={() => navigate('/dashboard/projects')}>
            {isRtl ? 'العودة للمكتبة الصوتية' : 'Back to Library'}
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const hasResults = Object.keys(content).length > 0;
  const summaryContent = getContent('summary', 1);
  const summaryMeta = summaryContent?.metadata as { main_topics?: string[]; key_insights?: string[] } | undefined;
  const quotesContent = getContent('quotes', 2);
  const quotesMeta = quotesContent?.metadata as { quotes?: { text: string; speaker: string }[] } | undefined;

  const tabs = [
    { icon: <FileText className="w-4 h-4" />,  labelAr: 'النص الكامل',    labelEn: 'Transcript',   key: 'transcript' },
    { icon: <Sparkles className="w-4 h-4" />,  labelAr: 'الملخص',         labelEn: 'Summary',      key: 'summary' },
    { icon: <Quote className="w-4 h-4" />,     labelAr: 'الاقتباسات',     labelEn: 'Quotes',       key: 'quotes' },
    { icon: <Share2 className="w-4 h-4" />,    labelAr: 'وسائل التواصل', labelEn: 'Social Media', key: 'social' },
  ];

  const platforms = [
    { id: 'linkedin_post',       label: 'LinkedIn',  icon: <Linkedin className="w-4 h-4" />,  color: '#0077B5' },
    { id: 'twitter_thread',      label: 'X Thread',  icon: <Twitter className="w-4 h-4" />,   color: '#CECECE' },
    { id: 'instagram_caption',   label: 'Instagram', icon: <Instagram className="w-4 h-4" />, color: '#E4405F' },
    { id: 'youtube_description', label: 'YouTube',   icon: <Youtube className="w-4 h-4" />,   color: '#FF0000' },
  ];

  // زر الترجمة
  const TranslateButton = ({ tabIndex }: { tabIndex: number }) => {
    if (!TRANSLATABLE_TABS.includes(tabIndex)) return null;

    const isTranslating = translating[tabIndex];
    const isShowingTranslated = showingTranslated[tabIndex];
    const error = translateError[tabIndex];
    const targetLang = project.language === 'ar' ? 'en' : 'ar';
    const targetLabel = targetLang === 'en' ? 'EN' : 'عر';

    return (
      <div className="flex flex-col items-end gap-1">
        <button
          onClick={() => toggleTranslation(tabIndex)}
          disabled={isTranslating}
          className={`flex items-center gap-1.5 px-3 h-8 rounded-lg border text-xs font-semibold transition-all
            ${isShowingTranslated
              ? 'bg-[#FF7A00]/15 border-[#FF7A00]/40 text-[#FF7A00] hover:bg-[#FF7A00]/20'
              : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isTranslating ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Languages className="w-3.5 h-3.5" />
          )}
          <span>
            {isTranslating
              ? (isRtl ? 'جاري الترجمة...' : 'Translating...')
              : isShowingTranslated
                ? (isRtl ? 'عرض الأصلي' : 'Show Original')
                : targetLabel
            }
          </span>
        </button>
        {error && (
          <span className="text-[10px] text-red-400">{error}</span>
        )}
      </div>
    );
  };

  return (
    <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
      {/* Header */}
      <div
        className="pb-6 border-b border-white/5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 select-none"
        style={{ direction: isRtl ? 'rtl' : 'ltr' }}
      >
        <div className={`flex flex-col items-start ${isRtl ? 'text-right' : 'text-left'}`}>
          <StatusBadge status={project.status as any} />
          <h1 className="text-xl md:text-3xl font-extrabold text-[#F2EDE6] mt-2.5 font-sans leading-tight">
            {project.title}
          </h1>
          <p className="text-xs text-white/50 mt-2 font-cairo flex items-center gap-2 flex-wrap">
            <span>📅 {new Date(project.created_at).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')}</span>
            {project.word_count && (
              <>
                <span>•</span>
                <span>📝 {project.word_count} {isRtl ? 'كلمة' : 'words'}</span>
              </>
            )}
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => navigate('/dashboard/projects')}
          className="flex items-center gap-1.5 h-10 px-4 text-xs font-semibold rounded-xl shrink-0"
        >
          {isRtl ? <ArrowRight className="w-4 h-4 ml-1" /> : <ArrowLeft className="w-4 h-4 mr-1" />}
          <span>{isRtl ? 'المكتبة الصوتية' : 'Podcast Tracks'}</span>
        </Button>
      </div>

      {!hasResults ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-5 text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#FF7A00]/10 flex items-center justify-center text-[#FF7A00] border border-[#FF7A00]/20">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="text-lg md:text-xl font-bold text-white">
            {isRtl ? 'لا توجد نتائج بعد' : 'No results yet'}
          </h2>
          <p className="text-sm text-white/50 leading-relaxed">
            {isRtl ? 'لم تكتمل معالجة هذه الحلقة بعد.' : 'This episode has not been processed yet.'}
          </p>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div
            className="border-b border-white/5 mb-6 flex overflow-x-auto gap-1 py-1"
            style={{ direction: isRtl ? 'rtl' : 'ltr' }}
          >
            {tabs.map((tab, idx) => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(idx); cancelEditing(); }}
                className={`flex items-center gap-2 px-5 py-3.5 text-xs md:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border-b-2
                  ${activeTab === idx ? 'text-[#FF7A00] border-[#FF7A00]' : 'text-white/45 border-transparent hover:text-white/80'}`}
              >
                {tab.icon}
                <span>{isRtl ? tab.labelAr : tab.labelEn}</span>
              </button>
            ))}
          </div>

          <div className="w-full relative min-h-[400px]" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            <AnimatePresence mode="wait">

              {/* ── Transcript ── */}
              {activeTab === 0 && (
                <motion.div key="t" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-3xl mx-auto">
                  <div className="bg-white/[0.015] border border-white/5 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                      <h3 className="text-sm font-bold text-white">
                        {isRtl ? 'النص الكامل' : 'Full Transcript'}
                      </h3>
                      <div className="flex items-center gap-2">
                        {!isEditing ? (
                          <>
                            {content.transcript && <CopyButton text={content.transcript.content} />}
                            <button
                              onClick={startEditing}
                              className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white text-xs font-semibold transition-colors"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{isRtl ? 'تعديل' : 'Edit'}</span>
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={cancelEditing}
                              disabled={isSaving}
                              className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white text-xs font-semibold transition-colors disabled:opacity-50"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>{isRtl ? 'إلغاء' : 'Cancel'}</span>
                            </button>
                            <button
                              onClick={saveTranscript}
                              disabled={isSaving}
                              className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-[#FF7A00] hover:bg-[#FF8820] text-black text-xs font-bold transition-colors disabled:opacity-50"
                            >
                              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                              <span>{isSaving ? (isRtl ? 'جاري الحفظ...' : 'Saving...') : (isRtl ? 'حفظ' : 'Save')}</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {saveError && (
                      <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 text-center">
                        {saveError}
                      </div>
                    )}

                    {isEditing ? (
                      <textarea
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        className="w-full min-h-[400px] p-4 bg-white/[0.03] border border-[#FF7A00]/30 rounded-xl text-sm text-white/90 leading-relaxed whitespace-pre-wrap resize-y outline-none focus:border-[#FF7A00]/60 transition-colors font-cairo"
                        dir={isRtl ? 'rtl' : 'ltr'}
                        autoFocus
                      />
                    ) : (
                      <p className="text-sm text-white/80 leading-relaxed whitespace-pre-wrap text-right">
                        {content.transcript?.content || (isRtl ? 'لا يوجد نص' : 'No transcript')}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* ── Summary ── */}
              {activeTab === 1 && (
                <motion.div key="s" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto flex flex-col gap-6">
                  <div className="bg-gradient-to-br from-[#FF7A00]/10 to-transparent border border-[#FF7A00]/20 rounded-3xl p-6">
                    <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                      <h3 className="text-sm font-bold text-[#FF7A00]">
                        {isRtl ? 'الملخص التنفيذي' : 'Executive Summary'}
                        {showingTranslated[1] && (
                          <span className="mr-2 text-[10px] bg-[#FF7A00]/20 text-[#FF7A00] px-2 py-0.5 rounded-full font-normal">
                            {project.language === 'ar' ? 'EN' : 'عر'}
                          </span>
                        )}
                      </h3>
                      <div className="flex items-center gap-2">
                        {summaryContent && <CopyButton text={summaryContent.content} />}
                        <TranslateButton tabIndex={1} />
                      </div>
                    </div>
                    <p className="text-base text-white leading-relaxed font-bold text-right">
                      {summaryContent?.content}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/[0.015] border border-white/5 p-6 rounded-2xl">
                      <h4 className="text-xs font-bold text-[#FF7A00] mb-4">📌 {isRtl ? 'المواضيع الرئيسية' : 'Main Topics'}</h4>
                      <ul className="flex flex-col gap-3">
                        {summaryMeta?.main_topics?.map((t, i) => (
                          <li key={i} className="text-sm text-white/80 flex items-start gap-2 text-right">
                            <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full mt-2 shrink-0" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white/[0.015] border border-white/5 p-6 rounded-2xl">
                      <h4 className="text-xs font-bold text-amber-400 mb-4">💡 {isRtl ? 'أبرز الأفكار' : 'Key Insights'}</h4>
                      <ul className="flex flex-col gap-3">
                        {summaryMeta?.key_insights?.map((t, i) => (
                          <li key={i} className="text-sm text-white/80 flex items-start gap-2 text-right">
                            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 shrink-0" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── Quotes ── */}
              {activeTab === 2 && (
                <motion.div key="q" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto flex flex-col gap-4">
                  {/* شريط الترجمة */}
                  <div className="flex justify-end">
                    <TranslateButton tabIndex={2} />
                  </div>
                  {showingTranslated[2] && (
                    <div className="text-[10px] text-white/30 text-right">
                      {project.language === 'ar' ? 'Showing English translation' : 'يعرض الترجمة العربية'}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(quotesMeta?.quotes ?? []).map((quote, idx) => (
                      <div key={idx} className="bg-gradient-to-br from-[#FF7A00]/[0.02] to-transparent border border-white/5 rounded-2xl p-6 flex flex-col justify-between min-h-[160px]">
                        <p className="text-base font-bold text-white leading-relaxed mb-4 text-right">{quote.text}</p>
                        <div className="flex items-center justify-between border-t border-white/5 pt-3">
                          <span className="text-xs text-white/55">{quote.speaker}</span>
                          <CopyButton text={quote.text} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── Social ── */}
              {activeTab === 3 && (
                <motion.div key="so" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-3xl mx-auto flex flex-col gap-6">
                  {/* شريط الترجمة للكل */}
                  <div className="flex justify-end items-center gap-3">
                    {showingTranslated[3] && (
                      <span className="text-[10px] text-white/30">
                        {project.language === 'ar' ? 'All posts in English' : 'جميع المنشورات بالعربية'}
                      </span>
                    )}
                    <TranslateButton tabIndex={3} />
                  </div>

                  {platforms.map((plat) => {
                    const row = getContent(plat.id, 3);
                    if (!row) return null;
                    return (
                      <div key={plat.id} className="bg-[#0F0F14]/60 border border-white/5 rounded-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: plat.color }}>
                              {plat.icon}
                            </div>
                            <h4 className="text-sm font-bold text-white">{plat.label}</h4>
                          </div>
                          <CopyButton text={row.content} />
                        </div>
                        <div className="p-5">
                          <p className="text-sm text-white/85 leading-relaxed whitespace-pre-wrap text-right">{row.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default ResultsPage;
