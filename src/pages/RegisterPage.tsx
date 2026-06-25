import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { SocialButton } from '../components/ui/SocialButton';
import { GlassCard } from '../components/ui/GlassCard';
import { VoiceBroadcastIllustration } from '../components/auth/VoiceBroadcastIllustration';
import { AudioLines, ChevronLeft, ChevronRight, Globe } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { lang, toggleLanguage, isRtl } = useLanguage();
  const navigate = useNavigate();
  const { signUp, loading, error: authError, loginWithGoogle } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [generalError, setGeneralError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');

    let hasErr = false;

    if (!fullName.trim()) {
      setNameError(isRtl ? 'الاسم الكامل مطلوب للتسجيل' : 'Full name is required to register');
      hasErr = true;
    } else {
      setNameError('');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError(isRtl ? 'البريد الإلكتروني مطلوب' : 'Email address is required');
      hasErr = true;
    } else if (!emailRegex.test(email)) {
      setEmailError(isRtl ? 'صيغة البريد الإلكتروني غير صالحة' : 'Invalid email address format');
      hasErr = true;
    } else {
      setEmailError('');
    }

    if (password.length < 6) {
      setPasswordError(isRtl ? 'يجب أن لا تقل كلمة المرور عن 6 أحرف' : 'Password must be at least 6 characters');
      hasErr = true;
    } else {
      setPasswordError('');
    }

    if (!acceptTerms) {
      setGeneralError(isRtl ? 'يرجى الموافقة على شروط الاستخدام وسياسة الخصوصية للاستمرار.' : 'Please accept the terms of service to continue.');
      hasErr = true;
    }

    if (hasErr) return;

    const res = await signUp(email, password, fullName);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setGeneralError(res.error || (isRtl ? 'حدث خطأ مجهول أثناء التسجيل.' : 'An error occurred during registration.'));
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0F] text-[#F2EDE6] font-cairo flex flex-col overflow-hidden leading-relaxed select-none">

      <div className="absolute inset-0 bg-grid-overlay opacity-30 z-0 pointer-events-none" />

      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[30%] left-[10%] w-72 h-72 rounded-full bg-[#FF7A00]/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-indigo-500/5 blur-[140px]" />
      </div>

      <header className="relative w-full z-10 px-6 py-5 max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20 transition-all group-hover:scale-110 group-hover:bg-primary-orange group-hover:text-brand-bg">
            <AudioLines className="w-5 h-5 text-primary-orange group-hover:text-brand-bg" />
          </div>
          <span className="text-xl font-bold tracking-wide text-white group-hover:text-primary-orange transition-colors">
            {isRtl ? 'صدى' : 'Sada'}
          </span>
        </Link>

        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all text-xs font-semibold cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-primary-orange" />
          <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
        </button>
      </header>

      <main className="relative flex-1 z-10 w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex items-center justify-center">

        <GlassCard className="w-full max-w-[1080px] grid grid-cols-1 lg:grid-cols-2 rounded-[28px] overflow-hidden shadow-2xl relative z-10">

          {/* COLUMN ONE: REGISTRATION FORM */}
          <div className="p-8 md:p-12 xl:p-16 flex flex-col justify-center order-1 lg:order-none border-t lg:border-t-0 border-white/5">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
                {isRtl ? (
                  <>ابدأ رحلة <span className="text-[#FF7A00]">صوتك</span> الآن مجاناً</>
                ) : (
                  <>Launch your <span className="text-[#FF7A00]">voice</span> journey for free</>
                )}
              </h1>
              <p className="text-sm text-white/50">
                {isRtl
                  ? 'حلقة واحدة، صدى يتردد في كل منصة.'
                  : 'A single episode, a cosmic resonance on all channels.'}
              </p>
            </div>

            {/* Google only */}
            <div className="mb-6">
              <SocialButton
                onClick={loginWithGoogle}
                icon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.08H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.92l2.85-2.22.81-.6z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.08l3.66 2.84c.87-2.6 3.3-4.54 6.16-4.54z" fill="#EA4335" />
                  </svg>
                }
                className="w-full"
              >
                {isRtl ? 'التسجيل بواسطة Google' : 'Continue with Google'}
              </SocialButton>
            </div>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-[1px] bg-white/10" />
              <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">
                {isRtl ? 'أو' : 'Or'}
              </span>
              <div className="flex-1 h-[1px] bg-white/10" />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              // بعد — isValid يظهر فقط عندما يكون هناك قيمة فعلية
              <Input
                label={isRtl ? 'الاسم الكامل' : 'Full Name'}
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={nameError}
                isValid={fullName.trim().length >= 3 && fullName.trim().length > 0}
                required
              />

              <Input
                label={isRtl ? 'البريد الإلكتروني' : 'Email Address'}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                isValid={email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                required
              />

              <Input
                label={isRtl ? 'كلمة المرور' : 'Password'}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={passwordError}
                isValid={password.length >= 6}
                required
              />
              <label className="flex items-start gap-3 mt-1.5 mb-5 select-none cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-1 accent-[#FF7A00] w-4 h-4 rounded cursor-pointer"
                />
                <span className="text-xs text-white/50 leading-relaxed font-sans">
                  {isRtl ? (
                    <>
                      أوافق على{' '}
                      <a href="#" className="text-[#FF7A00] hover:underline" onClick={(e) => e.preventDefault()}>شروط الخدمة</a>
                      {' '}و{' '}
                      <a href="#" className="text-[#FF7A00] hover:underline" onClick={(e) => e.preventDefault()}>سياسة الخصوصية</a>
                      {' '}الخاصة بسيرفر صدى.
                    </>
                  ) : (
                    <>
                      I accept the{' '}
                      <a href="#" className="text-[#FF7A00] hover:underline" onClick={(e) => e.preventDefault()}>Terms of Service</a>
                      {' '}and{' '}
                      <a href="#" className="text-[#FF7A00] hover:underline" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
                      {' '}of Sada.
                    </>
                  )}
                </span>
              </label>

              {generalError && (
                <div className="p-3.5 mb-4 rounded-xl bg-[#FF8A4C]/10 border border-[#FF8A4C]/25 text-xs text-[#FF8A4C]">
                  {generalError}
                </div>
              )}
              {authError && (
                <div className="p-3.5 mb-4 rounded-xl bg-[#FF8A4C]/10 border border-[#FF8A4C]/25 text-xs text-[#FF8A4C]">
                  {authError}
                </div>
              )}

              <Button type="submit" loading={loading} className="w-full">
                {isRtl ? 'إنشاء حساب جديد' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span className="text-white/45">
                {isRtl ? 'لديك حساب بالفعل؟' : 'Already have an account?'}
              </span>{' '}
              <Link to="/login" className="text-[#FF7A00] hover:underline hover:text-[#FF9130] font-semibold transition-all">
                {isRtl ? 'سجل الدخول الآن' : 'Log in here'}
              </Link>
            </div>

          </div>

          {/* COLUMN TWO: ILLUSTRATION */}
          <div className="bg-[#0D0D14] flex flex-col justify-between p-8 md:p-12 xl:p-16 relative overflow-hidden">
            <div className="absolute top-12 left-12 w-64 h-64 rounded-full bg-[#FF7A00]/5 blur-[80px]" />
            <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full bg-indigo-500/5 blur-[80px]" />

            <div className="relative flex z-10 w-full justify-end">
              <Link
                to="/"
                className="flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors py-1 px-3.5 rounded-lg border border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
              >
                {isRtl ? (
                  <><span>العودة للرئيسية</span><ChevronRight className="w-3.5 h-3.5" /></>
                ) : (
                  <><ChevronLeft className="w-3.5 h-3.5" /><span>Back to Home</span></>
                )}
              </Link>
            </div>

            <div className="my-auto">
              <VoiceBroadcastIllustration />
            </div>

            <div className="relative text-center mt-6">
              <p className="text-[10px] font-mono tracking-widest text-[#F2EDE6]/20 uppercase">
                {isRtl ? 'نظام دفق البث الرقمي المشفر' : 'HIGH FIDELITY AUDIO RE-TRANSCRIPTION ENGINE'}
              </p>
            </div>
          </div>

        </GlassCard>
      </main>

      <footer className="relative w-full z-10 py-6 text-center text-[11px] font-sans text-white/20 px-6 mt-auto">
        <p>© 1447 - {new Date().getFullYear()} Sada - {isRtl ? 'بنيت يدويًا بالحب والصدى' : 'Handcrafted with love and echo resonance.'}</p>
      </footer>

    </div>
  );
};
export default RegisterPage;