import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`relative rounded-[28px] background:rgba(255,255,255,0.03) border border-white/8 backdrop-blur-[28px] saturate-[160%] shadow-[0_40px_100px_rgba(0,0,0,0.5),0_0_80px_rgba(255,122,0,0.06),inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
