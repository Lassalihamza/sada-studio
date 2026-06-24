import React from 'react';

export const SadaLoadingScreen: React.FC = () => {
  return (
    <div id="sada-loading-screen" className="sada-loading">
      {/* Sada logo with pulse */}
      <div className="sada-loading__logo flex flex-col items-center gap-3">
        <svg
          className="w-16 h-16 text-[#FF7A00]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
        <span className="text-xl font-bold font-sans tracking-wider text-[#FF7A00]">SADA</span>
      </div>

      {/* 3 sequential dots */}
      <div className="sada-loading__dots">
        <div className="sada-loading__dot" />
        <div className="sada-loading__dot" />
        <div className="sada-loading__dot" />
      </div>

      <p className="text-sm text-white/50 font-sans tracking-wide">جاري التحقق من الجلسة...</p>
    </div>
  );
};

export default SadaLoadingScreen;
