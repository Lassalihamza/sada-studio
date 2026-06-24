import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Upload, Sparkles } from 'lucide-react';

export const HeroUploadSection: React.FC = () => {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="hero-upload glow-pulse" id="hero-upload-container">
      <div className="hero-upload__wave-bg" />

      <div className="space-y-4 max-w-2xl text-right">
        <h1 className="text-3xl font-bold text-[#F2EDE6] leading-tight">
          {isRtl ? (
            <>
              جاهز لتحويل <span className="text-[#FF7A00]">حلقتك</span> القادمة إلى محتوى؟
            </>
          ) : (
            <>
              Ready to transform your next <span className="text-[#FF7A00]">episode</span> content?
            </>
          )}
        </h1>
        <p className="text-white/60 leading-relaxed text-sm">
          {isRtl
            ? 'ارفع الحلقة، ودع صدى يحوّلها إلى ملخصات، اقتباسات، ومحتوى جاهز للنشر.'
            : 'Upload your podcast and let SADA generate semantic summaries, timestamps and social quotes.'}
        </p>
      </div>

      {/* بوابة نظيفة لصفحة الرفع الموحّدة — كل منطق الرفع موجود هناك فقط */}
      <div
        onClick={() => navigate('/dashboard/upload')}
        className="upload-zone cursor-pointer"
      >
        <div className="flex flex-col items-center justify-center p-8 text-center text-white select-none">
          <Upload className="w-12 h-12 text-[#FF7A00]/70 mb-4 animate-bounce" />
          <p className="upload-zone__text-primary">
            {isRtl ? 'اضغط هنا لرفع حلقة جديدة' : 'Click here to upload a new episode'}
          </p>
          <p className="upload-zone__text-secondary mt-1">
            MP3, WAV, M4A {isRtl ? 'حتى 50 ميجابايت' : 'up to 50 MB'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 mt-6">
        <button
          onClick={() => navigate('/dashboard/upload')}
          className="px-6 h-11 rounded-xl bg-[#FF7A00] text-[#0B0B0F] font-semibold text-sm hover:bg-[#FF7A00]/95 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isRtl ? 'رفع حلقة جديدة' : 'Upload New Episode'}</span>
        </button>
      </div>
    </section>
  );
};

export default HeroUploadSection;