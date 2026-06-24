import React from 'react';
import { motion } from 'motion/react';

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const SocialButton: React.FC<SocialButtonProps> = ({ icon, children, className = '', ...props }) => {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      className={`w-full h-[52px] cursor-pointer bg-white/[0.04] border border-white/10 rounded-[14px] text-sm text-[#F2EDE6] font-medium transition-colors hover:bg-white/[0.07] hover:border-white/[0.18] outline-none ${className}`}
      {...props}
    >
      <div className="flex items-center justify-center gap-2.5 w-full h-full">
        <span className="shrink-0">{icon}</span>
        <span>{children}</span>
      </div>
    </motion.button>
  );
};