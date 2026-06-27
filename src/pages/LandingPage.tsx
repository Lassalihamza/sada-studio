import React, { useState, useEffect, useRef } from 'react';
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
import Marquee from '../components/Marquee';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { 
  Globe, ArrowRight, ArrowLeft, Menu, X, Check, 
  ChevronDown, AudioLines, Star, Heart 
} from 'lucide-react';

interface SonicRipple {
  id: number;
  x: number;
  y: number;
  active: boolean;
}

// ── Waveform background — SVG رسم خطوط موجية ثابتة ──────────────────────────
const WaveformBackground: React.FC = () => {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const y = (i / 17) * 100;
    const amplitude = 0.4 + Math.sin(i * 0.7) * 0.3;
    const freq = 3 + (i % 4);
    const points = Array.from({ length: 120 }, (_, x) => {
      const px = (x / 119) * 100;
      const py = y + Math.sin((x / 119) * Math.PI * freq + i) * amplitude;
      return `${px},${py}`;
    }).join(' ');
    return { points, opacity: 0.018 + (i % 3) * 0.006 };
  });

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {lines.map((line, i) => (
        <polyline
          key={i}
          points={line.points}
          fill="none"
          stroke="#FF7A00"
          strokeWidth="0.08"
          opacity={line.opacity}
        />
      ))}
    </svg>
  );
};

export const LandingPage: React.FC = () => {
  const { lang, toggleLanguage, t, isRtl } = useLanguage();
  const navigate = useNavigate();

  const [pricePeriod, setPricePeriod] = useState<'monthly' | 'annually'>('monthly');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [ripples, setRipples] = useState<SonicRipple[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerSonicRipple = (e: React.MouseEvent) => {
    const newRipple: SonicRipple = { id: Date.now(), x: e.clientX, y: e.clientY, active: false };
    setRipples(prev => [...prev, newRipple]);
    setTimeout(() => setRipples(prev => prev.map(r => r.id === newRipple.id ? { ...r, active: true } : r)), 50);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== newRipple.id)), 1250);
  };

  const handleButtonMagnetMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.03)`;
  };

  const handleButtonMagnetLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    btn.style.transform = 'translate(0,0) scale(1)';
    btn.style.transition = 'transform 600ms cubic-bezier(0.23, 1, 0.32, 1)';
  };

  return (
    <div
      className={`min-h-screen bg-brand-bg text-bone font-sans selection:bg-primary-orange selection:text-brand-bg overflow-x-hidden relative ${isRtl ? 'font-cairo' : 'font-sans'}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* ── Easter egg ripples ── */}
      {ripples.map(rip => (
        <div
          key={rip.id}
          className="fixed pointer-events-none rounded-full border border-primary-orange/40 z-50 transition-all duration-[1300ms]"
          style={{
            top: rip.y, left: rip.x,
            transform: `translate(-50%, -50%) ${rip.active ? 'scale(10)' : 'scale(0.1)'}`,
            width: 180, height: 180,
            opacity: rip.active ? 0 : 0.7,
          }}
        />
      ))}

      {/* ══════════════════════════════════════════
          BACKGROUND LAYER — Sonic Depth Field
          ══════════════════════════════════════════ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">

        {/* طبقة 1 — خطوط waveform رفيعة تملأ الفضاء */}
        <WaveformBackground />

        {/* طبقة 2 — حلقتان كبيرتان تتنفسان من مركز الصفحة */}
        <div className="absolute inset-0 flex items-start justify-center" style={{ paddingTop: '15vh' }}>
          {[600, 960].map((size, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-[#FF7A00]"
              style={{
                width: size,
                height: size,
                opacity: i === 0 ? 0.055 : 0.028,
                animation: `sonicBreath ${10 + i * 4}s ease-in-out infinite`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>

        {/* طبقة 3 — gradient برتقالي ناعم في الأعلى */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 45% at 50% -5%, rgba(255,122,0,0.09) 0%, transparent 65%),
              radial-gradient(ellipse 40% 30% at 85% 75%, rgba(201,122,74,0.04) 0%, transparent 55%),
              radial-gradient(ellipse 35% 25% at 15% 55%, rgba(255,122,0,0.03) 0%, transparent 55%)
            `,
          }}
        />

        {/* طبقة 4 — نقاط ضوئية ثابتة قليلة */}
        {[
          { x: 12, y: 18, s: 1.5, o: 0.35 },
          { x: 88, y: 12, s: 1,   o: 0.25 },
          { x: 72, y: 42, s: 2,   o: 0.18 },
          { x: 22, y: 68, s: 1.5, o: 0.28 },
          { x: 91, y: 60, s: 1,   o: 0.2  },
          { x: 48, y: 88, s: 1.5, o: 0.15 },
          { x: 6,  y: 48, s: 1,   o: 0.22 },
          { x: 62, y: 8,  s: 2,   o: 0.12 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#FF7A00]"
            style={{
              left: `${p.x}%`, top: `${p.y}%`,
              width: p.s, height: p.s,
              opacity: p.o,
              boxShadow: `0 0 ${p.s * 5}px rgba(255,122,0,0.7)`,
            }}
          />
        ))}

        {/* طبقة 5 — vignette لتعميق الحواف */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(11,11,15,0.6) 100%)',
          }}
        />
      </div>

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-panel border-b border-white/5 bg-brand-bg/85 backdrop-blur-xl py-3 shadow-lg'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div onClick={triggerSonicRipple} className="flex items-center gap-2 group cursor-pointer select-none">
            <div className="w-9 h-9 rounded-xl bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20 transition-all group-hover:scale-110 group-hover:bg-primary-orange">
              <AudioLines className="w-5 h-5 text-primary-orange group-hover:text-brand-bg" />
            </div>
            <span className="text-xl font-bold font-cairo tracking-wide text-white group-hover:text-primary-orange transition-colors">
              {t.nav.logo}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/70">
            {[
              { href: '#compare-section', label: t.nav.features },
              { href: '#compare-section', label: t.nav.problem },
              { href: '#workflow-section', label: t.nav.workflow },
              { href: '#pricing-section', label: t.nav.pricing },
              { href: '#faq-section',     label: t.nav.faq },
            ].map((item, i) => (
              <a key={i} href={item.href} className="relative hover:text-white transition-colors py-1 group">
                {item.label}
                <span className={`absolute bottom-0 h-[2px] bg-primary-orange w-0 transition-all duration-300 group-hover:w-full ${isRtl ? 'right-0 origin-right' : 'left-0 origin-left'}`} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all text-xs font-semibold cursor-pointer">
              <Globe className="w-3.5 h-3.5 text-primary-orange" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <Link to="/login" className="text-xs sm:text-sm text-white/70 hover:text-primary-orange font-bold px-3 py-2 transition-colors">
              {isRtl ? 'دخول' : 'Log In'}
            </Link>
            <Link to="/login" className="hidden sm:inline-block bg-primary-orange hover:bg-orange-mid text-brand-bg px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all hover:scale-[1.02]">
              {t.nav.ctaBtn}
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu ── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-brand-bg/95 backdrop-blur-2xl z-30 flex flex-col justify-center items-center p-8 text-center space-y-6 md:hidden">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 p-2 rounded-full bg-white/5 cursor-pointer">
            <X className="w-6 h-6 text-white" />
          </button>
          {[
            { href: '#compare-section', label: t.nav.features },
            { href: '#compare-section', label: t.nav.problem },
            { href: '#workflow-section', label: t.nav.workflow },
            { href: '#pricing-section', label: t.nav.pricing },
            { href: '#faq-section',     label: t.nav.faq },
          ].map((item, i) => (
            <a key={i} href={item.href} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold font-cairo hover:text-primary-orange block">
              {item.label}
            </a>
          ))}
          <div className="pt-8 w-full max-w-xs space-y-3">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full block bg-primary-orange text-brand-bg font-bold py-3.5 rounded-xl text-center">
              {t.nav.ctaBtn}
            </Link>
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full block bg-white/5 border border-white/10 font-bold py-3 text-center rounded-xl">
              {isRtl ? 'تسجيل الدخول' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 relative px-4 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-start items-start text-right space-y-6" dir={t.dir}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-orange/5 border border-primary-orange/15 text-xs font-semibold text-primary-orange select-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-orange opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-orange" />
              </span>
              {t.hero.badge}
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.25] sm:leading-[1.18] font-cairo">
              {t.hero.titleLine1}{' '}
              <span className="block mt-1 bg-gradient-to-r from-orange-light via-primary-orange to-copper bg-clip-text text-transparent animate-shimmer inline-block">
                {t.hero.titleHighlight}
              </span>{' '}
              <span className="block mt-1">{t.hero.titleLine3}</span>
            </h1>

            <p className="text-white/70 max-w-xl text-base sm:text-lg leading-relaxed pt-2">
              {t.hero.subtitle}
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 w-full pt-4`}>
              <Link to="/login" className="bg-primary-orange text-brand-bg text-center font-bold px-8 py-4 rounded-2xl text-base shadow-lg shadow-primary-orange/15 transition-all hover:bg-orange-mid hover:scale-[1.02]">
                {t.hero.ctaPrimary}
              </Link>
              <button
                onClick={() => document.getElementById('demo-simulation-card')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-4 rounded-2xl text-sm border border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.hero.ctaSecondary}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            <div className="pt-6 text-xs text-white/40 flex items-center gap-2 select-none">
              <span>{t.hero.socialProof}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DemoSimulation t={t} />
          </div>
        </div>
      </section>

      {/* ── Wave divider ── */}
      <div className="w-full overflow-hidden leading-none relative z-10 opacity-30 mt-8 mb-4">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="rgba(255,122,0,0.04)" />
          <path d="M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30" fill="none" stroke="rgba(255,122,0,0.15)" strokeWidth="1" />
        </svg>
      </div>

      {/* ── Marquee ── */}
      <section className="py-8 bg-[#08080C] border-t border-b border-white/5 relative z-10 overflow-hidden">
        <Marquee items={isRtl ? FEATURE_MARQUEE_ITEMS_AR : FEATURE_MARQUEE_ITEMS_EN} direction="left" />
        <div className="mt-6">
          <Marquee items={PLATFORMS_MARQUEE} direction="right" isPlatform={true} />
        </div>
      </section>

      {/* ── Features ── */}
      <FeaturesProblemSolution t={t} />

      {/* ── Timeline ── */}
      <InteractiveTimeline t={t} />

      {/* ── Stats ── */}
      <section className="py-20 relative bg-brand-layer2 border-t border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {[
              { num: t.stats.creatorsNum, label: t.stats.creatorsLabel, sub: 'موثق من الخليج إلى المحيط' },
              { num: t.stats.accuracyNum, label: t.stats.accuracyLabel, sub: 'بما يشمل اللهجات واللكنات المختلفة', featured: true },
              { num: t.stats.speedNum,    label: t.stats.speedLabel,    sub: 'توليد متزامن بـ ١٢ لغة' },
            ].map((s, i) => (
              <div key={i} className={`p-6 rounded-2xl transition-all ${s.featured ? 'bg-white/[0.01] border border-primary-orange/15 shadow-lg shadow-primary-orange/5 relative' : 'bg-white/[0.01] border border-white/5 hover:border-white/10'}`}>
                {s.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-orange text-brand-bg text-[9px] font-bold px-2 rounded-full font-mono uppercase">
                    STABLE_ENGINE
                  </div>
                )}
                <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange block mb-2 tracking-tight">{s.num}</span>
                <p className="text-sm text-white/70 font-semibold">{s.label}</p>
                <span className="text-[10px] text-white/30 block mt-1">{s.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {[
              { initial: 'م', name: isRtl ? 'مازن الشريف' : 'Mazen Al-Sharif', role: isRtl ? 'مقدم بودكاست "عقل مالي"' : 'Host, "Venture Mind" Pod', color: '#FF7A00', rotate: '-0.5deg', quote: isRtl ? '«عانينا سابقاً من تدوين الحوارات باللهجة الخليجية، لكن صدى يفاجئنا بدقة مذهلة تفهم تلميحات الكلام وتوفر علينا ٨ ساعات عمل حقيقي لكل حلقة لدرجة لا تُصدق!»' : '"We previously struggled writing transcript workflows for Khaleeji dialects, but Sada surprises us with raw fidelity, saving up to 8 hours for each and every recording!"' },
              { initial: 'ر', name: isRtl ? 'ريهام محمود' : 'Reham Mahmoud', role: isRtl ? 'مدير شبكة "صوت حواء"' : 'Director, "Eve Voice" network', color: '#C97A4A', rotate: '0.5deg', quote: isRtl ? '«الفائدة الكبرى لصدى هي حزمة النشر اللحظية. كرت انستغرام وبوست لينكدإن يخرجان بأسلوب ذكي حقيقي يعبر عن نبرة صوتي.»' : '"The crowning achievement of Sada is the cross-platform campaign kit. The Instagram visual and LinkedIn post outputs mirror my voice naturally."' },
              { initial: 'أ', name: isRtl ? 'أنيس بن علي' : 'Anis bin Ali', role: isRtl ? 'منشئ محتوى إذاعي' : 'Audio producer, TuneFM', color: '#1ED760', rotate: '-0.2deg', quote: isRtl ? '«جربت العديد من منصات الذكاء الاصطناعي الغربية، وصراحة لا يوجد منصة تفهم البودكاستر العربي مثل صدى.»' : '"I processed hours across mainstream Western platforms, but none understand Middle Eastern dialects with Sada\'s authenticity."' },
            ].map((t2, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl glass-panel-hover" style={{ transform: `rotate(${t2.rotate})` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: `${t2.color}20`, color: t2.color }}>
                    {t2.initial}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{t2.name}</h4>
                    <p className="text-[11px] text-white/40">{t2.role}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-bone leading-relaxed italic">{t2.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing-section" className="py-24 bg-brand-bg relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/5 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
              {t.pricing.title}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-cairo">{t.pricing.subtitle}</h2>
            <div className="flex items-center gap-4 bg-brand-layer2 border border-white/5 rounded-2xl p-1.5 w-fit mx-auto mt-8">
              {(['monthly', 'annually'] as const).map(period => (
                <button key={period} onClick={() => setPricePeriod(period)}
                  className={`relative px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${pricePeriod === period ? 'bg-primary-orange text-brand-bg shadow-md' : 'text-white/40 hover:text-white/70'}`}>
                  {period === 'monthly' ? t.pricing.monthly : t.pricing.annually}
                  {period === 'annually' && (
                    <span className="absolute -top-6 -right-6 bg-emerald-500 text-white text-[8px] px-2 py-0.5 rounded-full font-mono uppercase font-bold animate-pulse">
                      {t.pricing.saveBtn}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            {PRICE_TIERS.map((tier, idx) => {
              const price = pricePeriod === 'monthly' ? tier.priceMonthly : tier.priceAnnually;
              return (
                <div key={idx} className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${tier.isPopular ? 'bg-gradient-to-b from-primary-orange/[0.08] via-brand-layer2 to-brand-bg border-2 border-primary-orange md:scale-[1.04] shadow-xl shadow-primary-orange/5' : 'bg-white/[0.01] border border-white/5 hover:border-white/10'}`}>
                  {tier.isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-orange to-orange-light text-brand-bg text-[10px] font-bold px-3.5 py-0.5 rounded-full shadow-md">
                      {t.pricing.popularBadge}
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 font-cairo">{isRtl ? tier.nameAr : tier.nameEn}</h3>
                    <div className="flex items-baseline gap-2 mb-6" dir={t.dir}>
                      <span className="text-4xl sm:text-5xl font-extrabold text-primary-orange tracking-tight">${price}</span>
                      <span className="text-xs text-white/50">{pricePeriod === 'monthly' ? t.pricing.periodMonthly : t.pricing.periodAnnually}</span>
                    </div>
                    <ul className="space-y-3.5 mb-8 text-xs sm:text-sm text-white/80" dir={t.dir}>
                      {(isRtl ? tier.featuresAr : tier.featuresEn).map((f, fi) => (
                        <li key={fi} className="flex items-start gap-2.5">
                          <span className="w-4 h-4 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20 mt-0.5 text-primary-orange">
                            <Check className="w-3 h-3" />
                          </span>
                          <span className="leading-normal">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to="/login" className={`w-full text-center font-bold py-3 px-4 rounded-xl transition-all duration-300 block ${tier.isPopular ? 'bg-primary-orange hover:bg-orange-mid text-brand-bg shadow-md' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                    {t.pricing.cta}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq-section" className="py-24 bg-brand-layer1 border-t border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold font-mono text-primary-orange bg-primary-orange/5 px-3 py-1 rounded-full border border-primary-orange/20 uppercase tracking-widest pb-1.5 inline-block mb-3">
              {t.faqs.title}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-cairo">{t.faqs.subtitle}</h2>
          </div>
          <div className="space-y-4">
            {FAQs_LIST.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`border-b border-white/5 pb-4 transition-all duration-300 ${isOpen ? 'border-primary-orange/30' : ''}`}>
                  <button onClick={() => setOpenFaqIndex(isOpen ? null : idx)} className="w-full flex items-center justify-between py-4 text-right hover:text-white transition-colors cursor-pointer">
                    <span className="text-sm sm:text-base font-bold font-cairo text-white/90">{isRtl ? faq.qAr : faq.qEn}</span>
                    <span className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-transform shrink-0 ${isOpen ? 'rotate-180 bg-primary-orange/10 text-primary-orange' : 'text-white/40'}`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[220px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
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

      {/* ── CTA ── */}
      <section className="py-28 relative overflow-hidden bg-gradient-to-b from-brand-bg to-brand-layer2">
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
          <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-cairo">{t.ctaSection.subtitle}</p>
          <div className="pt-4">
            <button
              onMouseMove={handleButtonMagnetMove}
              onMouseLeave={handleButtonMagnetLeave}
              onClick={() => navigate('/login')}
              className="bg-primary-orange text-brand-bg font-extrabold text-lg sm:text-xl px-12 py-5 rounded-2xl shadow-2xl shadow-primary-orange/20 hover:bg-orange-mid transition-all cursor-pointer font-cairo select-none outline-none"
            >
              {t.ctaSection.btn}
            </button>
          </div>
          <p className="text-xs text-white/40 tracking-wider">{t.ctaSection.subtext}</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-brand-layer3 border-t border-white/5 pt-16 pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-10 mb-10">
            <div className="md:col-span-3 space-y-4" dir={t.dir}>
              <div onClick={triggerSonicRipple} className="flex items-center gap-2 cursor-pointer select-none hover:underline underline-offset-4">
                <div className="w-8 h-8 rounded-lg bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20">
                  <AudioLines className="w-4 h-4 text-primary-orange" />
                </div>
                <span className="font-bold text-white text-lg font-cairo">{t.nav.logo}</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed font-cairo pr-2">{t.footer.desc}</p>
            </div>

            {[
              { title: t.footer.col1Title, links: [{ href: '#compare-section', label: t.footer.links[0] }, { href: '#pricing-section', label: t.footer.links[1] }, { href: '#faq-section', label: t.footer.links[2] }] },
              { title: t.footer.col2Title, links: [{ href: '#compare-section', label: t.footer.links[3] }, { href: '#workflow-section', label: t.footer.links[4] }, { href: '#faq-section', label: t.footer.links[5] }] },
              { title: t.footer.col3Title, links: [{ href: '#compare-section', label: t.footer.links[6] }, { href: '#faq-section', label: t.footer.links[7] }] },
            ].map((col, i) => (
              <div key={i} className="md:col-span-2 space-y-3" dir={t.dir}>
                <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-2 text-xs text-white/50">
                  {col.links.map((link, li) => (
                    <li key={li}><a href={link.href} className="hover:text-white transition-colors">{link.label}</a></li>
                  ))}
                  {i === 2 && <li className="text-[10px] text-primary-orange font-semibold">📍 {isRtl ? 'المملكة العربية السعودية' : 'Riyadh, KSA'}</li>}
                </ul>
              </div>
            ))}

            <div className="md:col-span-3 space-y-4" dir={t.dir}>
              <h4 className="text-xs font-bold text-primary-orange font-mono uppercase tracking-widest">{isRtl ? 'تابعنا' : 'Follow Us'}</h4>
              <div className="flex items-center gap-3">
                {[
                  { href: 'https://www.linkedin.com/in/hamza-lassali-74417533b', icon: 'fab fa-linkedin-in', hover: '#0077B5' },
                  { href: 'https://github.com/Lassalihamza', icon: 'fab fa-github', hover: '#24292e' },
                  { href: 'https://www.instagram.com/_merlive/', icon: 'fab fa-instagram', hover: '#E4405F' },
                  { href: 'https://x.com/x_merlive', icon: 'fab fa-x-twitter', hover: '#000' },
                  { href: 'https://wa.me/213795868909', icon: 'fab fa-whatsapp', hover: '#25D366' },
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:scale-110 transition-all duration-300"
                    style={{ ['--hover-bg' as any]: s.hover }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = s.hover)}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}>
                    <i className={`${s.icon} text-sm`} />
                  </a>
                ))}
              </div>
              <p className="text-[11px] text-white/40">{isRtl ? 'تواصل معنا عبر جميع المنصات' : 'Connect with us across all platforms'}</p>
            </div>
          </div>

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