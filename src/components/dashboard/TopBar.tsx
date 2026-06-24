import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../hooks/useAuth';
import { LogOut, Loader2 } from 'lucide-react';

interface TopBarProps {
  searchQuery?: string;
  setSearchQuery?: (val: string) => void;
}

export const TopBar: React.FC<TopBarProps> = () => {
  const { isRtl } = useLanguage();
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  // Time-aware smart greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      return isRtl ? 'صباح الخير' : 'Good morning';
    }
    if (hour < 17) {
      return isRtl ? 'مساء الخير' : 'Good afternoon';
    }
    return isRtl ? 'مساء النور' : 'Good evening';
  }, [isRtl]);

  const userName = user?.user_metadata?.full_name
    ?? user?.email?.split('@')[0]
    ?? (isRtl ? 'مستخدم صدى' : 'Sada User');

  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString(isRtl ? 'ar-SA' : 'en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }, [isRtl]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } catch (err) {
      console.error('Error signing out:', err);
      setSigningOut(false);
    }
  };

  return (
    <header className="topbar" id="dashboard-topbar">
      <div className="topbar-greeting">
        <span className="topbar-greeting-main">
          {greeting}، {userName} 👋
        </span>
        <span className="topbar-greeting-sub">
          {formattedDate}
        </span>
      </div>

      <div className="topbar-actions">
        <button
          onClick={handleSignOut}
          disabled={signingOut}
          className={`signout-btn group ${signingOut ? 'signout-btn--loading' : ''}`}
          aria-label={isRtl ? 'تسجيل الخروج' : 'Log out'}
        >
          {signingOut ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#FF7A00]" />
          ) : (
            <LogOut className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
          )}
          <span>{signingOut ? (isRtl ? 'جارٍ الخروج...' : 'Exiting...') : (isRtl ? 'خروج' : 'Exit')}</span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
