import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { PageHeader } from '../components/shared/PageHeader';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Shield, Bell, CreditCard, Globe, Volume2, Save, LogOut, CheckCircle, Sparkles, Star, Cpu
} from 'lucide-react';

type SettingsSection = 'profile' | 'language' | 'notifications' | 'subscription' | 'billing' | 'security';

export const SettingsPage: React.FC = () => {
  const { isRtl, setLanguage } = useLanguage();
  const { user, logout } = useAuth();

  // Active section state
  const [activeTab, setActiveTab] = useState<SettingsSection>('profile');

  // Form states matching mock details
  const [name, setName] = useState(user?.name || (isRtl ? 'أحمد الشمري' : 'Ahmad Al-Shammari'));
  const [email, setEmail] = useState(user?.email || 'ahmad@sada.co');
  const [defaultLang, setDefaultLang] = useState<'ar' | 'en' | 'auto'>('auto');

  // Notification toggles states
  const [notiCompletion, setNotiCompletion] = useState(true);
  const [notiWeekly, setNotiWeekly] = useState(false);
  const [notiMarketing, setNotiMarketing] = useState(true);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1200);
  };

  const navItems = [
    { id: 'profile' as const, labelAr: 'الملف الشخصي', labelEn: 'Profile Settings', icon: <User className="w-4 h-4" /> },
    { id: 'language' as const, labelAr: 'تفضيلات اللغة وصوت البث', labelEn: 'Language & Voice Defaults', icon: <Globe className="w-4 h-4" /> },
    { id: 'notifications' as const, labelAr: 'الإشعارات والتنبيهات', labelEn: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'subscription' as const, labelAr: 'الاشتراك والباقة الحالية', labelEn: 'Plan & Subscription', icon: <CreditCard className="w-4 h-4" /> }
  ];

  return (
    <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
      <PageHeader
        title={isRtl ? 'إعدادات الاستوديو' : 'Studio Configurations'}
        description={isRtl ? 'إدارة حسابك، وتفضيلات معالجة الذكاء الاصطناعي، ومتابعة حدود باقتك الحالية.' : 'Govern smart defaults, credentials, notification metrics, and subscription plans.'}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 mt-6 select-none" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
        
        {/* Settings Navigation Sidebar */}
        <div className="flex flex-col gap-1 w-full lg:w-[240px] shrink-0 text-right">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2.5 px-4 py-3.5 text-xs md:text-sm font-semibold rounded-xl cursor-pointer text-right transition-all duration-200
                  ${isActive 
                    ? 'bg-[#FF7A00]/10 text-[#FF7A00] border-r-2 border-[#FF7A00] font-bold' 
                    : 'text-white/45 hover:text-white hover:bg-white/[0.02]/30'
                  }
                `}
              >
                {item.icon}
                <span className="font-cairo">{isRtl ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}

          <button
            onClick={() => {
              if (confirm(isRtl ? 'هل تود تسجيل الخروج من صدى؟' : 'Are you sure you want to exit Sada?')) {
                logout();
              }
            }}
            className="flex items-center gap-2.5 px-4 py-3.5 text-xs md:text-sm font-semibold rounded-xl text-red-500 hover:bg-red-500/5 transition-all text-right mt-6"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-cairo">{isRtl ? 'تسجيل الخروج' : 'Exit Studio'}</span>
          </button>
        </div>

        {/* Dynamic Section Contents Card area */}
        <div className="w-full min-w-0">
          <form onSubmit={handleSaveSettings} className="bg-[#0F0F14]/40 border border-white/5 p-6 md:p-8 rounded-[28px] max-w-2xl w-full flex flex-col gap-6 relative select-none">
            
            {/* Active Tab: Profile */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5 text-right font-cairo"
              >
                <h3 className="text-sm md:text-base font-bold text-white border-b border-white/5 pb-2.5">
                  👤 {isRtl ? 'إعدادات الملف الشخصي للناشر' : 'Profile Settings'}
                </h3>

                <div className="flex flex-col gap-1.5 text-right">
                  <label className="text-xs text-white/50">{isRtl ? 'الاسم بالكامل *' : 'Full Name *'}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-4 text-xs md:text-sm bg-white/[0.02] border border-white/10 rounded-xl focus:border-[#FF7A00] outline-none text-right select-text"
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-right">
                  <label className="text-xs text-white/50">{isRtl ? 'البريد الإلكتروني المعتمد' : 'Corporate Email'}</label>
                  <input
                    type="email"
                    disabled
                    value={email}
                    className="w-full h-11 px-4 text-xs md:text-sm bg-white/5 border border-white/5 rounded-xl opacity-60 text-right font-mono"
                  />
                  <span className="text-[10px] text-white/30">{isRtl ? 'تتم مزامنة بريدك مع موفر الهوية ولا يمكن تعديله يدوياً.' : 'Email is synced with identity provider.'}</span>
                </div>
              </motion.div>
            )}

            {/* Active Tab: Language defaults */}
            {activeTab === 'language' && (
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5 text-right font-cairo"
              >
                <h3 className="text-sm md:text-base font-bold text-white border-b border-white/5 pb-2.5">
                  🌐 {isRtl ? 'تفضيلات اللغة وصوت البث' : 'Processing Defaults'}
                </h3>

                <div className="flex flex-col gap-1.5 text-right">
                  <label className="text-xs text-white/50">{isRtl ? 'لغة المعالجة الافتراضية' : 'Default Language'}</label>
                  <select
                    value={defaultLang}
                    onChange={(e) => setDefaultLang(e.target.value as any)}
                    className="w-full h-11 px-4 bg-[#0B0B0F] border border-white/10 rounded-xl text-xs md:text-sm text-white/80 outline-none text-right appearance-none"
                  >
                    <option value="auto">{isRtl ? 'استكشاف لغوي تلقائي (AI Auto Sign)' : 'AI Auto-Detect Language'}</option>
                    <option value="ar">{isRtl ? 'العربية الكلاسيكية واللهجات المحلية' : 'Arabic (Native vernacular)'}</option>
                    <option value="en">{isRtl ? 'الإنجليزية البحتة (Standard English)' : 'Standard English output'}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2.5 text-right mt-3 bg-white/[0.015] border border-white/5 p-4 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#FF7A00] animate-pulse" />
                    <span className="text-xs font-bold text-[#FF7A00]">{isRtl ? 'ميزة المترجم التلقائي الفائقة' : 'Sada Dual-Friction Translate'}</span>
                  </div>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    {isRtl 
                      ? 'تمكّن صدى من تحويل التسجيل العربي إلى حزمة إنجليزية كاملة تدمجك عالمياً بضغطة زر واحدة.' 
                      : 'Equips your local Arabic tracks onto global publish packages immediately.'}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Active Tab: Notifications */}
            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5 text-right font-cairo"
              >
                <h3 className="text-sm md:text-base font-bold text-white border-b border-white/5 pb-2.5">
                  🔔 {isRtl ? 'إعدادات الإشعارات والتنبيهات الميتاداتا' : 'Email Alerts & Ping Triggers'}
                </h3>

                {/* Switch 1 */}
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.01] transition-all border border-transparent hover:border-white/5 text-right">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-sm font-bold text-white">{isRtl ? 'تنزلات وتنبيه اكتمال المعالجة' : 'Notify when analysis is completed'}</span>
                    <span className="text-[10px] md:text-xs text-white/40">{isRtl ? 'أرسل بريداً إلكترونياً عند نضوج حزمة صدى بالكامل.' : 'Ping my inbox with summary packet.'}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notiCompletion}
                    onChange={(e) => setNotiCompletion(e.target.checked)}
                    className="w-4 h-4 accent-[#FF7A00] cursor-pointer"
                  />
                </div>

                {/* Switch 2 */}
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.01] transition-all border border-transparent hover:border-white/5 text-right">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-sm font-bold text-white">{isRtl ? 'تقرير صدى التحليلي الأسبوعي' : 'Weekly podcasting report metrics'}</span>
                    <span className="text-[10px] md:text-xs text-white/40">{isRtl ? 'ملخص بنسب الاستماع والمشاركة وإحصاءات الأداء.' : 'Weekly analytics of your contents.'}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notiWeekly}
                    onChange={(e) => setNotiWeekly(e.target.checked)}
                    className="w-4 h-4 accent-[#FF7A00] cursor-pointer"
                  />
                </div>
              </motion.div>
            )}

            {/* Active Tab: Subscription */}
            {activeTab === 'subscription' && (
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5 text-right font-cairo"
              >
                <h3 className="text-sm md:text-base font-bold text-white border-b border-white/5 pb-2.5">
                  💳 {isRtl ? 'الاشتراك والباقة الحالية' : 'Current Active Plan'}
                </h3>

                {/* Prem premium plan card metrics */}
                <div className="bg-gradient-to-br from-[#FF7A00]/20 via-[#FF7A00]/5 to-transparent border border-[#FF7A00]/30 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden text-right">
                  <div className="absolute top-2 left-4">
                    <Star className="w-5 h-5 text-[#FF7A00] animate-bounce" />
                  </div>

                  <div>
                    <span className="text-[10px] bg-[#FF7A00]/15 text-[#FF7A00] border border-[#FF7A00]/25 rounded-full py-1 px-3.5 font-bold uppercase tracking-wider">
                      {isRtl ? 'باقة صدى المتقدمة — PREMIUM' : 'PREMIUM COMPLIANT'}
                    </span>
                    <h4 className="text-base md:text-xl font-extrabold text-white mt-3 font-sans">
                      {isRtl ? 'الاستوديو الاحترافي المفتوح' : 'Professional Infinite Suite'}
                    </h4>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      {isRtl ? 'تتم الترقية تلقائياً: ١٢ أكتوبر ٢٠٢٥ • $٤٩/الشهر' : 'Next billing cycle: Oct 12, 2025 • $49/mo'}
                    </p>
                  </div>
                </div>

                {/* Progress limits meter */}
                <div className="flex flex-col gap-3.5 bg-white/[0.015] border border-white/5 p-4 rounded-xl text-right">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-white/40">{isRtl ? 'دقائق رفع البث الميزان:' : 'Available track limit usage:'}</span>
                    <span className="text-white">١٨٢ / ٦٠٠ {isRtl ? 'دقيقة' : 'Minutes'}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF7A00] rounded-full" style={{ width: '31%' }} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Bottom Form Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 mt-4 select-none">
              <div className="h-4">
                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 font-cairo"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>{isRtl ? 'تم تحديث التفضيلات في أرشيف صدى بنجاح.' : 'Sada Studio settings stored successfully.'}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {activeTab !== 'subscription' && (
                <Button
                  type="submit"
                  variant="primary"
                  loading={saving}
                  className="h-11 px-6 text-xs font-semibold rounded-xl shrink-0 flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <Save className="w-4 h-4 text-black" />
                  <span>{isRtl ? 'حفظ التحديثات' : 'Save Configurations'}</span>
                </Button>
              )}
            </div>

          </form>
        </div>

      </div>

    </DashboardLayout>
  );
};
