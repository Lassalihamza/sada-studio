import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../hooks/useProjects';
import { useAuth } from '../hooks/useAuth';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { PageHeader } from '../components/shared/PageHeader';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';
import { WaveformMini } from '../components/dashboard/WaveformMini';
import { UploadCloud, FileAudio, Check, AlertCircle, Sparkles, AlertTriangle, ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MAX_UPLOAD_MB = 50;
const PARTIAL_PROCESS_MB = 24;

export const UploadPage: React.FC = () => {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();
  const { addProject } = useProjects();
  const { user } = useAuth();
  // Form States
  const [file, setFile] = useState<File | null>(null);
  const [audioDuration, setAudioDuration] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');

  // Drag states
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Uploading progress simulated
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // File input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper to format duration beautifully
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // هل الملف يتجاوز 24MB؟
  const isLargeFile = file ? file.size > PARTIAL_PROCESS_MB * 1024 * 1024 : false;

  // Safe file handling
  const handleFileChange = (selectedFile: File) => {
    if (!selectedFile) return;

    // Reject non-audio
    if (!selectedFile.type.startsWith('audio/') && !selectedFile.name.endsWith('.mp3') && !selectedFile.name.endsWith('.wav') && !selectedFile.name.endsWith('.m4a')) {
      alert(isRtl ? 'عذراً! نرجو رفع ملفات صوتية فقط (MP3, WAV, M4A)' : 'Please upload audio files only (MP3, WAV, M4A)');
      return;
    }

    // رفض الملفات التي تتجاوز 50MB
    if (selectedFile.size > MAX_UPLOAD_MB * 1024 * 1024) {
      alert(isRtl
        ? `حجم الملف يتجاوز ${MAX_UPLOAD_MB} ميجابايت. يرجى رفع ملف أصغر.`
        : `File size exceeds ${MAX_UPLOAD_MB}MB limit. Please upload a smaller file.`
      );
      return;
    }

    setFile(selectedFile);
    // Autofill title if empty
    if (!title) {
      const nameWithoutExt = selectedFile.name.substring(0, selectedFile.name.lastIndexOf('.')) || selectedFile.name;
      setTitle(nameWithoutExt);
    }

    // Attempt to extract duration
    try {
      const audioUrl = URL.createObjectURL(selectedFile);
      const audioHelper = new Audio(audioUrl);
      audioHelper.onloadedmetadata = () => {
        setAudioDuration(formatDuration(audioHelper.duration));
      };
    } catch (e) {
      console.error(e);
      setAudioDuration('45:00'); // fallback default
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const onDragLeave = () => {
    setIsDragOver(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Start Upload Sequence
  const handleStartUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title.trim() || !user) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);

    const { project, error } = await addProject({
      title: title,
      language: language,
      file: file,
      onProgress: (percent) => setUploadProgress(percent),
    });

    if (project) {
      setTimeout(() => {
        navigate(`/dashboard/processing/${project.id}`);
      }, 800);
    } else {
      setIsUploading(false);
      setUploadProgress(0);
      setUploadError(error || (isRtl ? 'فشل الرفع. حاول مجدداً.' : 'Upload failed. Please try again.'));
    }
  };

  // Messages depending on progress percentage
  const getProgressMessage = () => {
    if (uploadProgress <= 30) return isRtl ? 'نرسل صوتك بأمان...' : 'Sending your voice securely...';
    if (uploadProgress <= 70) return isRtl ? 'الحلقة في طريقها...' : 'Episode is on its way...';
    if (uploadProgress <= 99) return isRtl ? 'لحظات ونبدأ المعالجة...' : 'Moments away from editing...';
    return isRtl ? 'رُفعت الحلقة! جارٍ التحليل...' : 'Episode uploaded safely! Starting analysis...';
  };

  return (
    <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
      <PageHeader
        title={isRtl ? 'رفع حلقة جديدة' : 'Upload New Episode'}
        description={isRtl ? 'ارفع حلقتك الصوتية ودع صدى ينسج الملخصات والمنشورات التسويقية بكفاءة.' : 'Upload your raw track, and watch Sada compile social artifacts seamlessly.'}
        action={
          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 h-10 px-4 text-xs"
          >
            {isRtl ? <ArrowRight className="w-4 h-4 ml-1" /> : <ArrowLeft className="w-4 h-4 mr-1" />}
            <span>{isRtl ? 'العودة للوحة التحكم' : 'Return to Dashboard'}</span>
          </Button>
        }
      />

      {/* ── Banner تحذير الملف الكبير ── */}
      <AnimatePresence>
        {isLargeFile && !isUploading && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-4 flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25"
          >
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-amber-300 font-cairo">
                {isRtl ? 'الملف أكبر من 24 ميجابايت' : 'File exceeds 24MB'}
              </p>
              <p className="text-xs text-amber-400/80 leading-relaxed font-cairo">
                {isRtl
                  ? `حجم ملفك ${(file!.size / 1024 / 1024).toFixed(1)} ميجابايت. سيتم رفعه كاملاً، لكن المعالجة ستتم على أول 45 دقيقة فقط من الحلقة. الجزء الباقي لن يُحلَّل في هذه النسخة.`
                  : `Your file is ${(file!.size / 1024 / 1024).toFixed(1)}MB. It will upload fully, but only the first ~45 minutes will be processed. The rest will not be analyzed in this version.`
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 mt-6">
        {/* Left Column: Dropzone/Progress */}
        <div className="w-full min-w-0">
          <AnimatePresence mode="wait">
            {!isUploading ? (
              <motion.div
                key="dropzone-area"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  onClick={triggerFileSelect}
                  className={`drop-zone group transition-all duration-300 border-2 border-dashed rounded-[28px] min-h-[380px] p-8 flex flex-col items-center justify-center gap-6 cursor-pointer relative overflow-hidden select-none
                    ${isDragOver 
                      ? 'border-[#FF7A00] bg-[#FF7A00]/[0.06] shadow-[0_0_60px_rgba(255,122,0,0.08),_inset_0_0_40px_rgba(255,122,0,0.04)]' 
                      : file 
                        ? 'border-[#FF7A00]/40 bg-[#0F0F14]' 
                        : 'border-[#FF7A00]/20 bg-[#FF7A00]/[0.015] hover:border-[#FF7A00]/50 hover:bg-[#FF7A00]/[0.04]'
                    }
                  `}
                >
                  {/* Floating decorative echo rings on hover or dragover */}
                  <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center opacity-40">
                    <div className="w-[280px] h-[280px] rounded-full border border-[#FF7A00]/5 animate-pulse" />
                    <div className="w-[180px] h-[180px] rounded-full border border-[#FF7A00]/10" />
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
                    className="hidden"
                    accept="audio/*"
                  />

                  {file ? (
                    <div className="flex flex-col items-center gap-5 w-full max-w-sm relative z-10">
                      <div className="w-16 h-16 rounded-full bg-[#FF7A00]/15 flex items-center justify-center text-[#FF7A00] border border-[#FF7A00]/30 animate-pulse">
                        <FileAudio className="w-8 h-8" />
                      </div>
                      <div className="text-center w-full">
                        <span className="text-xs font-mono uppercase bg-[#FF7A00]/10 text-[#FF7A00] py-1 px-3 rounded-full border border-[#FF7A00]/25">
                          {isRtl ? 'تم تحديد الملف بنجاح' : 'Audio Track Identified'}
                        </span>
                        <h3 className="text-base font-bold text-white mt-3 truncate w-full px-4">
                          {file.name}
                        </h3>
                        <p className="text-xs text-white/50 mt-1.5 font-mono">
                          {(file.size / (1024 * 1024)).toFixed(1)} MB • {audioDuration || (isRtl ? 'جاري الحساب...' : 'Calculating...')}
                        </p>
                      </div>

                      <div className="w-full mt-2">
                        <WaveformMini seed={file.name} isHovered={true} status="completed" />
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFile(null);
                          setAudioDuration('');
                          setTitle('');
                        }}
                        className="h-10 px-4 text-xs font-semibold rounded-xl"
                      >
                        {isRtl ? 'استبدال الملف' : 'Choose Different File'}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center max-w-md relative z-10">
                      <div className="w-20 h-20 rounded-full bg-[#FF7A00]/10 flex items-center justify-center text-[#FF7A00] mb-4 border border-[#FF7A00]/20 animate-pulse" style={{ animationDuration: '4s' }}>
                        <UploadCloud className="w-10 h-10" />
                      </div>
                      <h3 className="text-base md:text-xl font-bold text-white mb-2 font-sans">
                        {isRtl ? 'اسحب ملف الحلقة هنا' : 'Drop your episode file here'}
                      </h3>
                      <p className="text-xs md:text-sm text-white/50 mb-3 font-cairo">
                        {isRtl ? 'أو اضغط لاختيار الملف يدوياً من جهازك' : 'Or browse directory to upload manually'}
                      </p>
                      {/* ── معلومات الحجم والمعالجة ── */}
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[10px] text-white/30 font-mono tracking-wider px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">
                          MP3 · WAV · M4A — {isRtl ? 'حتى 50 ميجابايت' : 'up to 50MB'}
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] text-amber-400/60 font-cairo px-3 py-1 rounded-full border border-amber-500/10 bg-amber-500/[0.03]">
                          <Info className="w-3 h-3 shrink-0" />
                          {isRtl
                            ? 'الملفات أكبر من 24 ميجابايت: تُعالَج أول 45 دقيقة فقط'
                            : 'Files over 24MB: only first 45 min will be processed'
                          }
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="upload-progress-area"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex flex-col items-center justify-center min-h-[380px] p-8 border border-[#FF7A00]/20 rounded-[28px] bg-[#0B0B0F] relative overflow-hidden select-none shadow-[0_20px_60px_rgba(255,122,0,0.04)]">
                  {/* Glowing core animation behind status details */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#FF7A00]/[0.03] blur-[80px] pointer-events-none rounded-full" />

                  <span className="text-[52px] md:text-7xl font-extrabold text-[#FF7A00] font-mono select-none tracking-tight leading-none mb-3">
                    {uploadProgress}%
                  </span>

                  <h3 className="text-base md:text-lg font-bold text-white mb-2 font-sans">
                    {getProgressMessage()}
                  </h3>
                  
                  <p className="text-xs text-white/45 mb-6 max-w-xs text-center font-mono truncate">
                    {file?.name}
                  </p>

                  <div className="w-full max-w-md upload-progress-bar bg-white/5 h-1.5 rounded-full overflow-hidden mb-1">
                    <div
                      className="upload-progress-bar__fill h-full bg-gradient-to-r from-[#FF7A00] to-amber-500 rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(255,122,0,0.6)]"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Metadata details form */}
        <div className="w-full lg:w-[360px] shrink-0">
          <form onSubmit={handleStartUpload} className="meta-form bg-white/[0.015] border border-white/5 rounded-3xl p-6 flex flex-col gap-5 select-none relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

            <div className="flex items-center gap-2 pb-3 border-b border-white/5">
              <Sparkles className="w-4 h-4 text-[#FF7A00]" />
              <h3 className="text-sm md:text-base font-bold text-white">
                {isRtl ? 'بيانات حلقة صدى' : 'Episode Metadata'}
              </h3>
            </div>

            {/* Title */}
            <div className="flex flex-col gap-1.5 text-right">
              <label htmlFor="episode-title-field" className="text-xs font-semibold text-white/60 font-cairo">
                {isRtl ? 'عنوان الحلقة *' : 'Episode Title *'}
              </label>
              <input
                id="episode-title-field"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isRtl ? 'مثال: حلقة ٤٥ — الذكاء الاصطناعي العربي' : 'e.g. Ep 45: Artificial Intelligence'}
                className="w-full h-11 px-4 text-xs md:text-sm bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00]/50 outline-none transition-all placeholder:text-white/20 select-text text-right"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5 text-right font-cairo">
              <label htmlFor="episode-desc-field" className="text-xs font-semibold text-white/60">
                {isRtl ? 'وصف معزز للحلقة' : 'Smart Summary Intro'}
              </label>
              <textarea
                id="episode-desc-field"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder={isRtl ? 'اكتب تلميح أو تلخيص لخطوط الحلقة العريضة لتوجيه الذكاء الاصطناعي...' : 'Add rough notes or details to guide AI outlines...'}
                className="w-full p-4 text-xs md:text-sm bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00]/50 outline-none resize-none transition-all placeholder:text-white/20 select-text text-right leading-relaxed"
              />
            </div>

            {/* Select Language selection */}
            <div className="flex flex-col gap-1.5 text-right font-cairo">
              <label htmlFor="episode-lang-field" className="text-xs font-semibold text-white/60">
                {isRtl ? 'طابع ولغة البث' : 'Target Lang Pattern'}
              </label>
              <div className="relative">
                <select
                  id="episode-lang-field"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'ar' | 'en')}
                  className="w-full h-11 px-4 bg-[#0F0F14] border border-white/10 rounded-xl text-xs md:text-sm focus:border-[#FF7A00] outline-none cursor-pointer text-right appearance-none"
                >
                  <option value="ar">{isRtl ? 'العربية (اللهجات الفصحى والخليجية)' : 'Arabic (Native Dialects)'}</option>
                  <option value="en">{isRtl ? 'الإنكليزية (English Standard)' : 'English (Standard)'}</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center px-2 text-white/50">
                  🌐
                </div>
              </div>
            </div>

            {uploadError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-400 text-center">
                {uploadError}
              </div>
            )}

            {/* Full-width Trigger Button */}
            <div className="relative group/btn mt-2">
              <Button
                type="submit"
                variant="primary"
                disabled={!file || !title.trim()}
                loading={isUploading}
                className="w-full shadow-lg rounded-xl flex items-center justify-center gap-2 group-hover/btn:scale-[1.01]"
              >
                <span>{isRtl ? 'بدء معالجة صوت صدى' : 'Ignite Sada Sonic Core'}</span>
              </Button>

              {/* Tooltip if disabled */}
              {(!file || !title.trim()) && (
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/btn:opacity-100 transition-opacity bg-red-950 border border-red-500/20 text-[10px] text-red-300 py-1 px-3.5 rounded-lg whitespace-nowrap pointer-events-none z-30 font-cairo">
                  {isRtl ? 'أضف ملفاً صوتياً وعنواناً أولاً للمتابعة' : 'Embed audio file and configure title to continue.'}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};