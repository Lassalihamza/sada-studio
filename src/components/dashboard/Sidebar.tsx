import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../hooks/useAuth';
import { 
  LayoutDashboard, 
  FileAudio, 
  Sparkles, 
  BarChart3, 
  Settings, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  isExpanded: boolean;
  setIsExpanded: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isExpanded, setIsExpanded }) => {
  const { isRtl } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    if (window.confirm(isRtl ? 'هل تود تسجيل الخروج من صدى؟' : 'Disconnect session?')) {
      try {
        await signOut();
      } catch (err) {
        console.error('Error signing out:', err);
      }
    }
  };

  const currentPath = location.pathname;

  const navItems = [
    {
      id: 'dashboard',
      icon: <LayoutDashboard className="w-5 h-5 shrink-0" />,
      label: isRtl ? 'لوحة التحكم' : 'Dashboard',
      path: '/dashboard',
      enabled: true,
    },
    {
      id: 'projects',
      icon: <FileAudio className="w-5 h-5 shrink-0" />,
      label: isRtl ? 'مشاريعي' : 'My Pods',
      path: '/dashboard/projects',
      enabled: true, // ✅ مفعّل — الصفحة موجودة
    },
    {
      id: 'generate',
      icon: <Sparkles className="w-5 h-5 shrink-0" />,
      label: isRtl ? 'توليد المحتوى' : 'AI Content',
      path: '/dashboard/generate',
      enabled: false, // قريباً
    },
    {
      id: 'analytics',
      icon: <BarChart3 className="w-5 h-5 shrink-0" />,
      label: isRtl ? 'التحليلات' : 'Analytics',
      path: '/dashboard/analytics',
      enabled: false, // قريباً
    },
  ];

  const bottomItems = [
    {
      id: 'settings',
      icon: <Settings className="w-5 h-5 shrink-0" />,
      label: isRtl ? 'الإعدادات' : 'Settings',
      path: '/dashboard/settings',
      enabled: true, // ✅ مفعّل — الصفحة موجودة
    },
  ];

  const avatarLetter = user?.user_metadata?.full_name?.[0]
    ?? user?.email?.[0]?.toUpperCase()
    ?? '؟';

  return (
    <aside className="sidebar" id="dashboard-sidebar">
      <div 
        onClick={() => navigate('/dashboard')}
        className="sidebar-logo flex items-center justify-center text-[#FF7A00] transition-transform duration-200 hover:scale-110 cursor-pointer"
        title={isRtl ? 'صدى البودكاست' : 'Sada Podcast'}
      >
        <svg
          className="w-8 h-8 font-sans"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActive = currentPath === item.path
            || (item.path !== '/dashboard' && currentPath.startsWith(item.path));

          if (item.enabled) {
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`sidebar-item ${isActive ? 'sidebar-item--active' : ''}`}
                aria-label={item.label}
              >
                {item.icon}
                <span className="sidebar-tooltip">{item.label}</span>
              </Link>
            );
          } else {
            return (
              <div
                key={item.id}
                className="sidebar-item sidebar-item--disabled group"
                aria-label={`${item.label} (${isRtl ? 'قريباً' : 'Soon'})`}
              >
                {item.icon}
                <span className="sidebar-tooltip flex flex-col items-center">
                  <span>{item.label}</span>
                  <span className="sidebar-soon-badge">
                    {isRtl ? 'قريباً' : 'Soon'}
                  </span>
                </span>
              </div>
            );
          }
        })}

        <div className="sidebar-divider" />

        {bottomItems.map((item) => {
          const isActive = currentPath === item.path;
          if (item.enabled) {
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`sidebar-item ${isActive ? 'sidebar-item--active' : ''}`}
                aria-label={item.label}
              >
                {item.icon}
                <span className="sidebar-tooltip">{item.label}</span>
              </Link>
            );
          } else {
            return (
              <div
                key={item.id}
                className="sidebar-item sidebar-item--disabled group"
                aria-label={`${item.label} (${isRtl ? 'قريباً' : 'Soon'})`}
              >
                {item.icon}
                <span className="sidebar-tooltip flex flex-col items-center">
                  <span>{item.label}</span>
                  <span className="sidebar-soon-badge">
                    {isRtl ? 'قريباً' : 'Soon'}
                  </span>
                </span>
              </div>
            );
          }
        })}
      </nav>

      <div className="sidebar-bottom flex flex-col items-center gap-4">
        <button
          onClick={handleSignOut}
          className="sidebar-item text-red-500/60 hover:text-red-500"
          title={isRtl ? 'تسجيل الخروج' : 'Logout'}
          aria-label={isRtl ? 'تسجيل الخروج' : 'Logout'}
        >
          <LogOut className="w-5 h-5" />
          <span className="sidebar-tooltip">
            {isRtl ? 'خروج' : 'Logout'}
          </span>
        </button>

        <div 
          className="sidebar-avatar cursor-pointer"
          onClick={() => navigate('/dashboard/settings')}
          title={user?.email || (isRtl ? 'مستكشف صدى' : 'Sada Guest')}
        >
          {avatarLetter}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;