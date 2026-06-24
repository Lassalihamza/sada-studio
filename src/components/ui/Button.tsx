import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  ...props
}) => {
  const baseStyles = "relative flex items-center justify-center gap-2 cursor-pointer font-cairo font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed select-none overflow-hidden outline-none";
  
  const variants = {
    primary: "bg-[#FF7A00] text-[#0B0B0F] hover:bg-[#FF9130] hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_20px_rgba(255,122,0,0.3)] min-h-[52px]",
    secondary: "bg-white/5 border border-white/10 text-[#F2EDE6] hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] min-h-[52px]",
    outline: "bg-transparent border border-[#FF7A00]/45 text-[#FF7A00] hover:bg-[#FF7A00]/10 hover:scale-[1.02] active:scale-[0.98] min-h-[52px]"
  };

  return (
    <motion.button
      whileHover={loading ? {} : { y: -2 }}
      whileTap={loading ? {} : { scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          {/* Custom continuous rotary spinner */}
          <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>جاري التحميل...</span>
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
