import React, { createContext, useContext, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const DashboardLayoutContext = createContext<boolean>(false);

interface DashboardLayoutProps {
  children?: React.ReactNode;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  id?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  searchQuery,
  setSearchQuery,
  id,
}) => {
  const { isRtl } = useLanguage();
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  
  // Detect if we are already nested within a parent DashboardLayout
  const isAlreadyInLayout = useContext(DashboardLayoutContext);

  if (isAlreadyInLayout) {
    // Direct render children or Outlet if wrapped again
    return <>{children || <Outlet />}</>;
  }

  return (
    <DashboardLayoutContext.Provider value={true}>
      <div
        id={id || 'dashboard-root-layout'}
        className="dashboard-layout animate-fadeIn"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Background abstract particles */}
        <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#FF7A00]/[0.02] blur-[150px]" />
          <div className="absolute bottom-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/[0.02] blur-[170px]" />
        </div>

        {/* Sidebar navigation */}
        <Sidebar isExpanded={sidebarExpanded} setIsExpanded={setSidebarExpanded} />

        {/* Main Container */}
        <div className="dashboard-main relative z-10 w-full min-w-0">
          <TopBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          
          {/* Scrollable Content Pane */}
          <main className="dashboard-content w-full max-w-7xl mx-auto">
            {children || <Outlet />}
          </main>
        </div>
      </div>
    </DashboardLayoutContext.Provider>
  );
};

export default DashboardLayout;
