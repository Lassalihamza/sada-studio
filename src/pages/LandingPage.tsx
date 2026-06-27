import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  FEATURE_MARQUEE_ITEMS_AR, 
  FEATURE_MARQUEE_ITEMS_EN, 
  PLATFORMS_MARQUEE, 
  PRICE_TIERS, 
  FAQs_LIST 
} from '../types';
import DemoSimulation from '../components/DemoSimulation';
import FeaturesProblemSolution from '../components/FeaturesProblemSolution';
import InteractiveTimeline from '../components/InteractiveTimeline';
import Marquee from '../components/Marquee' ;
import '@fortawesome/fontawesome-free/css/all.min.css';
import { 
  Globe, 
  ArrowRight, 
  ArrowLeft, 
  Menu, 
  X, 
  Check, 
  ChevronDown, 
  AudioLines, 
  Star, 
  Heart 
} from 'lucide-react';

interface SonicRipple {
  id: number;
  x: number;
  y: number;
  active: boolean;
}

export const LandingPage: React.FC = () => {
  const { lang, toggleLanguage, t, isRtl } = useLanguage();
  const navigate = useNavigate();

  const [pricePeriod, setPricePeriod] = useState<'monthly' | 'annually'>('monthly');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [ripples, setRipples] = useState<SonicRipple[]>([]);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; speed: number; size: number; isOrange: boolean }[]>([]);

  // Core background points generation
  useEffect(() => {
    const temp = [];
    for (let i = 0; i < 48; i++) {
      temp.push({
        id: i,
        x: Math.random() * 100, // percentage
        y: Math.random() * 100, // percentage
        speed: 12 + Math.random() * 20, // seconds duration
        size: 1.5 + Math.random() * 2.5, // pixels
        isOrange: Math.random() > 0.55
      });
    }
    setParticles(temp);
  }, []);

  // Track window scroll for beautiful navigation blur backdrop
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Easter egg: Sonic Wave ripple emitter when clicking logos
  const triggerSonicRipple = (e: React.MouseEvent) => {
    const clientX = e.clientX;
    const clientY = e.clientY;
    const newRipple: SonicRipple = {
      id: Date.now(),
      x: clientX,
      y: clientY,
      active: false
    };

    setRipples((prev) => [...prev, newRipple]);

    // Fast state update to trigger animation scaling
    setTimeout(() => {
      setRipples((prev) =>
        prev.map((r) => (r.id === newRipple.id ? { ...r, active: true } : r))
      );
    }, 50);

    // Remove ripple after 1200ms
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1250);
  };

  // Button magnet movement coordinates tracker
  const handleButtonMagnetMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.03)`;
  };

  const handleButtonMagnetLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    button.style.transform = 'translate(0,0) scale(1)';
    button.style.transition = 'transform 600ms cubic-bezier(0.23, 1, 0.32, 1)';
  };

  return (
    <div 
      className={`min-h-screen bg-brand-bg text-bone font-sans selection:bg-primary-orange selection:text-brand-bg overflow-x-hidden relative ${
        isRtl ? 'font-cairo' : 'font-sans'
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* EASTER EGG SONIC RIPPLES CANVAS LAYER */}
      {ripples.map((rip) => (
        <div
          key={rip.id}
          className="fixed pointer-events-none rounded-full border border-primary-orange/40 bg-primary-orange/1 z-50 transition-all duration-[1300ms] cubic-bezier(0.23,1,0.32,1)"
          style={{
            top: `${rip.y}px`,
            left: `${rip.x}px`,
            transform: `translate(-50%, -50%) ${rip.active ? 'scale(10)' : 'scale(0.1)'}`,
            width: '180px',
            height: '180px',
            opacity: rip.active ? 0 : 0.7,
          }}
        />
      ))}

      {/* BACKGROUND FLOATING PARTICLES - DIRECTIONALLY AWARE (Drifts inverse in LTR vs RTL) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" id="particle-aquarium-layer">
        {particles.map((p) => {
          return (
            <div
              key={p.id}
              className={`absolute rounded-full transition-all opacity-40 pointer-events-none`}
              style={{
                top: `${p.y}%`,
                left: `${p.x}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.isOrange ? '#FF7A00' : '#ffffff',
                boxShadow: p.isOrange ? '0 0 8px #FF7A00' : 'none',
                animation: 'float 8s ease-in-out infinite',
                animationDelay: `${p.id * 150}ms`,
                transform: `translateX(${(p.id % 2 === 0 ? 1 : -1) * (isRtl ? -15 : 15)}px)`
              }}
            />
          );
        })}
      </div>

      {/* TOP GLOW GRADIENT - SUNSET OF THE NARRATOR */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none z-0">
        <div 
          className="w-full h-full opacity-65 transition-all duration-700"
          style={{
            background: isRtl
              ? 'radial-gradient(ellipse 85% 55% at 50% -5%, rgba(255, 122, 0, 0.14) 0%, rgba(201, 122, 74, 0.08) 35%, rgba(26, 20, 32, 0.05) 60%, transparent 80%)'
              : 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,122,0,0.12) 0%, rgba(255,122,0,0.04) 40%, transparent 70%)'
          }}
        />
      </div>

      {/* NAVBAR */}
      <header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled 
            ? 'glass-panel border-b border-white/5 bg-brand-bg/85 backdrop-blur-xl py-3 shadow-lg' 
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
        id="app-main-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* Logo Brandmark - Easter Egg Trigger */}
          <div 
            onClick={triggerSonicRipple}
            className="flex items-center gap-2 group cursor-pointer select-none"
            title="انقر لتجربة تأثير الصدى!"
            id="brand-logo-trigger"
          >
            <div className="w-9 h-9 rounded-xl bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20 transition-all group-hover:scale-110 group-hover:bg-primary-orange group-hover:text-brand-bg">
              <AudioLines className="w-5 h-5 text-primary-orange group-hover:text-brand-bg" />
            </div>
            <span className="text-xl font-bold font-cairo tracking-wide text-white group-hover:text-primary-orange transition-colors">
              {t.nav.logo}
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/70" id="desktop-nav-links">
            <a href="#compare-section" className="relative hover:text-white transition-colors py-1 group">
              {t.nav.features}
              <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
            </a>
            <a href="#compare-section" className="relative hover:text-white transition-colors py-1 group">
              {t.nav.problem}
              <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
            </a>
            <a href="#workflow-section" className="relative hover:text-white transition-colors py-1 group">
              {t.nav.workflow}
              <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
            </a>
            <a href="#pricing-section" className="relative hover:text-white transition-colors py-1 group">
              {t.nav.pricing}
              <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
            </a>
            <a href="#faq-section" className="relative hover:text-white transition-colors py-1 group">
              {t.nav.faq}
              <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
            </a>
          </nav>

          {/* Action Row: Language toggle + CTAs */}
          <div className="flex items-center gap-3">
            {/* Language Switch Ribbon */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all text-xs font-semibold cursor-pointer"
              id="language-switch-btn"
            >
              <Globe className="w-3.5 h-3.5 text-primary-orange" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Login Link */}
            <Link 
              to="/login"
              className="text-xs sm:text-sm text-white/70 hover:text-primary-orange font-bold px-3 py-2 transition-colors"
            >
              {isRtl ? 'دخول' : 'Log In'}
            </Link>

            {/* CTA Register Initiate button - Dynamic route mapping */}
            <Link
              to="/login"
              className="hidden sm:inline-block bg-primary-orange hover:bg-orange-mid text-brand-bg px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-primary-orange/20 transition-all scale-100 hover:scale-[1.02] active:scale-[0.98]"
              id="navbar-cta-btn"
            >
              {t.nav.ctaBtn}
            </Link>

            {/* Mobile burger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              id="mobile-menu-burger"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE PERSISTENT NAV MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-brand-bg/95 backdrop-blur-2xl z-30 flex flex-col justify-center items-center p-8 animate-fadeIn text-center space-y-6 md:hidden" id="mobile-nav-panel">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 cursor-pointer"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <a 
            href="#compare-section" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold font-cairo hover:text-primary-orange block"
          >
            {t.nav.features}
          </a>
          <a 
            href="#compare-section" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold font-cairo hover:text-primary-orange block"
          >
            {t.nav.problem}
          </a>
          <a 
            href="#workflow-section" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold font-cairo hover:text-primary-orange block"
          >
            {t.nav.workflow}
          </a>
          <a 
            href="#pricing-section" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold font-cairo hover:text-primary-orange block"
          >
            {t.nav.pricing}
          </a>
          <a 
            href="#faq-section" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold font-cairo hover:text-primary-orange block"
          >
            {t.nav.faq}
          </a>

          <div className="pt-8 w-full max-w-xs space-y-3">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block bg-primary-orange text-brand-bg font-bold py-3.5 rounded-xl shadow-lg shadow-primary-orange/20 text-center"
            >
              {t.nav.ctaBtn}
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block bg-white/5 border border-white/10 font-bold py-3 text-center rounded-xl"
            >
              {isRtl ? 'تسجيل الدخول' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 relative px-4 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* COLUMN 1: INTENTIONAL NARRATIVE BLOCK (7 COLS on big screens) */}
          <div className="lg:col-span-7 flex flex-col justify-start items-start text-right space-y-6" dir={t.dir}>
            
            {/* Status Live Tag */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-orange/5 border border-primary-orange/15 text-xs font-semibold text-primary-orange select-none animate-fadeIn">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-orange"></span>
              </span>
              {t.hero.badge}
            </span>

            {/* Display XL Splittable Title with responsive font clamps */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.25] sm:leading-[1.18] tracking-normal lg:tracking-normal font-cairo">
              {t.hero.titleLine1}{' '}
              <span className="block mt-1 bg-gradient-to-r from-orange-light via-primary-orange to-copper bg-clip-text text-transparent animate-shimmer inline-block relative pr-2">
                {t.hero.titleHighlight}
              </span>{' '}
              <span className="block mt-1">{t.hero.titleLine3}</span>
            </h1>

            {/* Humanized Subtitle and Copywriting */}
            <p className="text-white/70 max-w-xl text-base sm:text-lg leading-relaxed pt-2">
              {t.hero.subtitle}
            </p>

            {/* Action Row containing Register routing triggers */}
            <div className={`flex flex-col sm:flex-row gap-4 w-full pt-4 ${isRtl ? 'sm:justify-start' : 'sm:justify-start'}`}>
              <Link
                to="/login"
                className="bg-primary-orange text-brand-bg text-center font-bold px-8 py-4 rounded-2xl text-base shadow-lg shadow-primary-orange/15 transition-all select-none hover:bg-orange-mid scale-100 hover:scale-[1.02] active:scale-[0.98]"
                id="hero-primary-action"
              >
                {t.hero.ctaPrimary}
              </Link>

              <button
                onClick={() => {
                  const target = document.getElementById('demo-simulation-card');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-4 rounded-2xl text-sm border border-white/10 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                id="hero-secondary-action"
              >
                <span>{t.hero.ctaSecondary}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Proof label */}
            <div className="pt-6 text-xs text-white/40 flex items-center gap-2 select-none">
              <span>{t.hero.socialProof}</span>
            </div>

          </div>

          {/* COLUMN 2: THE INTERACTIVE LIVE PIPELINE SIMULATOR (5 COLS on big screens) */}
          <div className="lg:col-span-5">
            <DemoSimulation t={t} />
          </div>

        </div>
      </section>

      {/* WAVE INTERVAL WAVY SVG DIVIDER */}
      <div className="w-full overflow-hidden leading-none relative z-10 opacity-30 mt-8 mb-4">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="rgba(255,122,0,0.04)" />
          <path d="M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30" fill="none" stroke="rgba(255,122,0,0.15)" strokeWidth="1" />
        </svg>
      </div>

      {/* FEATURE ROTATING MARQUEE BANDS */}
      <section className="py-8 bg-[#08080C] border-t border-b border-white/5 relative z-10 overflow-hidden">
        <Marquee
          items={isRtl ? FEATURE_MARQUEE_ITEMS_AR : FEATURE_MARQUEE_ITEMS_EN}
          direction="left"
        />
        <div className="mt-6">
          <Marquee
            items={PLATFORMS_MARQUEE}
            direction="right"
            isPlatform={true}
          />
        </div>
      </section>
      {/* SECTION: PROBLEM VS SOLUTION CONTRAST */}
      <FeaturesProblemSolution t={t} />

      {/* SECTION: DYNAMIC STEPS WORKFLOW TIMELINE */}
      <InteractiveTimeline t={t} />

      {/* SHIELD OF SUCCESS AND STATS SECTION */}
      <section className="py-20 relative bg-brand-layer2 border-t border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center" id="live-statistics-row">
            {/* Stat 1 */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all">
              <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange block mb-2 tracking-tight">
                {t.stats.creatorsNum}
              </span>
              <p className="text-sm text-white/70 font-semibold">{t.stats.creatorsLabel}</p>
              <span className="text-[10px] text-white/30 block mt-1">موثق من الخليج إلى المحيط</span>
            </div>

            {/* Stat 2 */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-primary-orange/15 shadow-lg shadow-primary-orange/5 transition-all relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-orange text-brand-bg text-[9px] font-bold px-2 rounded-full font-mono uppercase">
                STABLE_ENGINE
              </div>
              <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange block mb-2 tracking-tight">
                {t.stats.accuracyNum}
              </span>
              <p className="text-sm text-white/70 font-semibold">{t.stats.accuracyLabel}</p>
              <span className="text-[10px] text-white/30 block mt-1">بما يشمل اللهجات واللكنات المختلفة</span>
            </div>

            {/* Stat 3 */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all">
              <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange block mb-2 tracking-tight">
                {t.stats.speedNum}
              </span>
              <p className="text-sm text-white/70 font-semibold">{t.stats.speedLabel}</p>
              <span className="text-[10px] text-white/30 block mt-1">توليد متزامن بـ ١٢ لغة</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION: GLASS-MORPHIC TESTIMONIALS */}
      <section className="py-24 bg-gradient-to-b from-brand-bg via-[#1A1420] to-brand-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/10 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
              {isRtl ? 'أصداء ملهمينا' : 'Venture Testimonials'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight font-cairo">
              {isRtl ? 'شركاء النجاح يروون حكايتهم مع صدى' : 'What Premium Podcasters Produce'}
            </h2>
          </div>

          {/* Testimonial Cards Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start" id="testimonials-grid">
            
            {/* Testimonial 1 */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover" style={{ transform: 'rotate(-0.5deg)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#FF7A00]/20 flex items-center justify-center text-primary-orange font-bold text-sm">
                  م
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{isRtl ? 'مازن الشريف' : 'Mazen Al-Sharif'}</h4>
                  <p className="text-[11px] text-white/40">{isRtl ? 'مقدم بودكاست "عقل مالي"' : 'Host, "Venture Mind" Pod'}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-bone leading-relaxed italic">
                {isRtl 
                  ? '«عانينا سابقاً من تدوين الحوارات باللهجة الخليجية، لكن صدى يفاجئنا بدقة مذهلة تفهم تلميحات الكلام وتوفر علينا ٨ ساعات عمل حقيقي لكل حلقة لدرجة لا تُصدق!»' 
                  : '“We previously struggled writing transcript workflows for Khaleeji dialects, but Sada surprises us with raw fidelity, saving up to 8 hours for each and every recording!”'}
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover border-primary-orange/25" style={{ transform: 'rotate(0.5deg)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-copper/20 flex items-center justify-center text-copper font-bold text-sm">
                  ر
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{isRtl ? 'ريهام محمود' : 'Reham Mahmoud'}</h4>
                  <p className="text-[11px] text-white/40">{isRtl ? 'مدير شبكة "صوت حواء"' : 'Director, "Eve Voice" network'}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-bone leading-relaxed italic">
                {isRtl 
                  ? '«الفائدة الكبرى لصدى هي حزمة النشر اللحظية. كرت انستغرام وبوست لينكدإن يخرجان بأسلوب ذكي حقيقي يعبر عن نبرة صوتي وليس كلاماً عاماً مكرراً.»' 
                  : '“The crowning achievement of Sada is the cross-platform campaign kit. The Instagram visual and LinkedIn post outputs mirror my voice naturally, refusing standard static templates.”'}
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover" style={{ transform: 'rotate(-0.2deg)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1ED760]/10 flex items-center justify-center text-[#1ED760] font-bold text-sm">
                  أ
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{isRtl ? 'أنيس بن علي' : 'Anis bin Ali'}</h4>
                  <p className="text-[11px] text-white/40">{isRtl ? 'منشئ محتوى إذاعي' : 'Audio producer, TuneFM'}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-bone leading-relaxed italic">
                {isRtl 
                  ? '«جربت العديد من منصات الذكاء الاصطناعي الغربية، وصراحة لا يوجد منصة تفهم البودكاستر العربي مثل صدى. الاستثمار في هذه شبكتنا الجميلة أفضل قرار اتخذته.»' 
                  : '“I processed hours across mainstream Western platforms, but none understand Middle Eastern dialects with Sada’s authenticity.”'}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION: PRICING WITH DYNAMIC PRICE PERIOD TOGGLE */}
      <section id="pricing-section" className="py-24 bg-brand-bg relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/5 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
              {t.pricing.title}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-cairo">
              {t.pricing.subtitle}
            </h2>

            {/* Price Period Slider Toggle */}
            <div className="flex items-center gap-4 bg-brand-layer2 border border-white/5 rounded-2xl p-1.5 w-fit mx-auto mt-8 relative" id="price-period-slider">
              <button
                onClick={() => setPricePeriod('monthly')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  pricePeriod === 'monthly' ? 'bg-primary-orange text-brand-bg shadow-md' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {t.pricing.monthly}
              </button>
              <button
                onClick={() => setPricePeriod('annually')}
                className={`relative px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  pricePeriod === 'annually' ? 'bg-primary-orange text-brand-bg shadow-md' : 'text-white/40 hover:text-white/70'
                }`}
              >
                <span>{t.pricing.annually}</span>
                {/* Save 20% pill indicator */}
                <span className={`absolute -top-6 -right-6 bg-emerald-500 text-white text-[8px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wide font-bold animate-pulse`}>
                  {t.pricing.saveBtn}
                </span>
              </button>
            </div>
          </div>

          {/* Pricing cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto" id="pricing-matrix">
            {PRICE_TIERS.map((tier, idx) => {
              const price = pricePeriod === 'monthly' ? tier.priceMonthly : tier.priceAnnually;
              return (
                <div 
                  key={idx}
                  className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                    tier.isPopular 
                      ? 'bg-gradient-to-b from-primary-orange/[0.08] via-brand-layer2 to-brand-bg border-2 border-primary-orange scale-100 md:scale-[1.04] shadow-xl shadow-primary-orange/5' 
                      : 'bg-white/[0.01] border border-white/5 hover:border-white/10'
                  }`}
                  id={`pricing-card-${idx}`}
                >
                  {/* Popular tag badge */}
                  {tier.isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-orange to-orange-light text-brand-bg text-[10px] font-bold px-3.5 py-0.5 rounded-full font-sans shadow-md">
                      {t.pricing.popularBadge}
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 font-cairo">
                      {isRtl ? tier.nameAr : tier.nameEn}
                    </h3>
                    
                    {/* Price with currency code */}
                    <div className="flex items-baseline gap-2 mb-6" dir={t.dir}>
                      <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange tracking-tight">
                        ${price}
                      </span>
                      <span className="text-xs text-white/50">
                        {pricePeriod === 'monthly' ? t.pricing.periodMonthly : t.pricing.periodAnnually}
                      </span>
                    </div>

                    {/* Features checklist */}
                    <ul className="space-y-3.5 mb-8 text-xs sm:text-sm text-white/80" dir={t.dir}>
                      {(isRtl ? tier.featuresAr : tier.featuresEn).map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <span className="w-4 h-4 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20 mt-0.5 text-primary-orange">
                            <Check className="w-3 h-3" />
                          </span>
                          <span className="leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing action button redirects dynamically to /register */}
                  <Link
                    to="/login"
                    className={`w-full text-center font-bold py-3 px-4 rounded-xl transition-all duration-300 block ${
                      tier.isPopular 
                        ? 'bg-primary-orange hover:bg-orange-mid text-brand-bg shadow-md hover:shadow-primary-orange/20' 
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    {t.pricing.cta}
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION: ACCORDION FAQs */}
      <section id="faq-section" className="py-24 bg-brand-layer1 border-t border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/5 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
              {t.faqs.title}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-cairo">
              {t.faqs.subtitle}
            </h2>
          </div>

          {/* Accordion Panels list */}
          <div className="space-y-4" id="faq-accordion-box">
            {FAQs_LIST.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`border-b border-white/5 pb-4 transition-all duration-300 ${
                    isOpen ? 'border-primary-orange/30' : ''
                  }`}
                  id={`faq-panel-${idx}`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-4 text-right hover:text-white transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold font-cairo text-white/90">
                      {isRtl ? faq.qAr : faq.qEn}
                    </span>
                    <span className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-transform shrink-0 ${
                      isOpen ? 'rotate-180 bg-primary-orange/10 text-primary-orange' : 'text-white/40'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Panel Content collapsible */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-[220px] opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed p-2 bg-white/[0.01] rounded-xl border border-white/5 font-cairo">
                      {isRtl ? faq.aAr : faq.aEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) SECTION WITH LARGE MAGNETIC BTN */}
      <section className="py-28 relative overflow-hidden bg-gradient-to-b from-brand-bg to-brand-layer2">
        {/* Giant ambient glow of the voice studio */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary-orange/15 rounded-full blur-[140px] pointer-events-none z-0" />
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center space-y-8">
          
          <span className="text-xs uppercase font-mono tracking-widest font-bold text-primary-orange px-3.5 py-1.5 rounded-full bg-primary-orange/5 border border-primary-orange/15 inline-block">
            {isRtl ? 'بادر بالانضمام للريادة الصوتية' : 'CLAIM YOUR CREATOR RIGHTS'}
          </span>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight font-cairo">
            {t.ctaSection.title}{' '}
            <span className="block mt-1.5 bg-gradient-to-r from-orange-light to-primary-orange bg-clip-text text-transparent animate-shimmer inline-block">
              {t.ctaSection.titleHighlight}
            </span>
          </h2>

          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-cairo">
            {t.ctaSection.subtitle}
          </p>

          {/* Large dynamic magnet button following client mice moves - Leads directly to registration */}
          <div className="pt-4">
            <button
              onMouseMove={handleButtonMagnetMove}
              onMouseLeave={handleButtonMagnetLeave}
              className="bg-primary-orange text-brand-bg font-extrabold text-lg sm:text-xl px-12 py-5.5 rounded-2xl shadow-2xl shadow-primary-orange/20 hover:bg-orange-mid scale-100 hover:scale-[1.04] transition-all cursor-pointer font-cairo select-none outline-none"
              id="cta-magnetic-epic-btn"
              onClick={() => navigate('/login')}
            >
              {t.ctaSection.btn}
            </button>
          </div>

          <p className="text-xs text-white/40 tracking-wider">
            {t.ctaSection.subtext}
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-layer3 border-t border-white/5 pt-16 pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-10 mb-10">
            {/* Description Col 1 */}
            <div className="md:col-span-3 space-y-4" dir={t.dir}>
              <div 
                onClick={triggerSonicRipple}
                className="flex items-center gap-2 cursor-pointer select-none underline-offset-4 hover:underline"
              >
                <div className="w-8 h-8 rounded-lg bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20">
                  <AudioLines className="w-4 h-4 text-primary-orange" />
                </div>
                <span className="font-bold text-white text-lg font-cairo">{t.nav.logo}</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed font-cairo pr-2">
                {t.footer.desc}
              </p>
            </div>

            {/* Col 2 Product Links */}
            <div className="md:col-span-2 space-y-3" dir={t.dir}>
              <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">{t.footer.col1Title}</h4>
              <ul className="space-y-2 text-xs text-white/50">
                <li><a href="#compare-section" className="hover:text-white transition-colors">{t.footer.links[0]}</a></li>
                <li><a href="#pricing-section" className="hover:text-white transition-colors">{t.footer.links[1]}</a></li>
                <li><a href="#faq-section" className="hover:text-white transition-colors">{t.footer.links[2]}</a></li>
              </ul>
            </div>

            {/* Col 3 Resources */}
            <div className="md:col-span-2 space-y-3" dir={t.dir}>
              <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">{t.footer.col2Title}</h4>
              <ul className="space-y-2 text-xs text-white/50">
                <li><a href="#compare-section" className="hover:text-white transition-colors">{t.footer.links[3]}</a></li>
                <li><a href="#workflow-section" className="hover:text-white transition-colors">{t.footer.links[4]}</a></li>
                <li><a href="#faq-section" className="hover:text-white transition-colors">{t.footer.links[5]}</a></li>
              </ul>
            </div>

            {/* Col 4 Company */}
            <div className="md:col-span-2 space-y-3" dir={t.dir}>
              <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">{t.footer.col3Title}</h4>
              <ul className="space-y-2 text-xs text-white/50">
                <li><a href="#compare-section" className="hover:text-white transition-colors">{t.footer.links[6]}</a></li>
                <li><a href="#faq-section" className="hover:text-white transition-colors">{t.footer.links[7]}</a></li>
                <li className="text-[10px] text-primary-orange font-semibold">📍 {isRtl ? 'المملكة العربية السعودية' : 'Riyadh, KSA'}</li>
              </ul>
            </div>
            {/* Col 5 Social Media */}
            <div className="md:col-span-3 space-y-4" dir={t.dir}>
  
              <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">
                {isRtl ? 'تابعنا' : 'Follow Us'}
              </h4>

              <div className="flex items-center gap-3 whitespace-nowrap"><a href="https://www.linkedin.com/in/hamza-lassali-74417533b "target="_blank"rel="noopener noreferrer"className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#0077B5] hover:text-white hover:scale-110 transition-all duration-300">
                <i className="fab fa-linkedin-in text-sm"></i>
                </a> 
                <a href="https://github.com/Lassalihamza"target="_blank"rel="noopener noreferrer"className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#24292e] hover:text-white hover:scale-110 transition-all duration-300">
                  <i className="fab fa-github text-sm"></i>
                </a>
                <a href="https://www.instagram.com/_merlive/"target="_blank"rel="noopener noreferrer"className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:scale-110 transition-all duration-300">
                  <i className="fab fa-instagram text-sm"></i>
                </a>
                <a href="https://x.com/x_merlive"target="_blank"rel="noopener noreferrer"className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:bg-black hover:text-white hover:scale-110 transition-all duration-300">
                  <i className="fab fa-x-twitter text-sm"></i>
                </a>
                <a href="https://wa.me/213795868909"target="_blank"rel="noopener noreferrer"className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#25D366] hover:text-white hover:scale-110 transition-all duration-300">
                  <i className="fab fa-whatsapp text-sm"></i>
                </a>
              </div>

              <p className="text-[11px] text-white/40 leading-relaxed"> {isRtl? 'تواصل معنا عبر جميع المنصات' : 'Connect with us across all platforms'}</p>

            </div>


           
          </div>

          {/* Copyright bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 gap-4" dir={t.dir}>
            <span>{t.footer.rights}</span>
            <div className="flex items-center gap-2">
              <span>{isRtl ? 'صُنع بكل حب للأصوات العربية' : 'Crafted with passion for Middle Eastern storytellers'}</span>
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse inline-block" />
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};
export default LandingPage;
