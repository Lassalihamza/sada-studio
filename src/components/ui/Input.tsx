import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Check, Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isValid?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  isValid = false,
  type = 'text',
  className = '',
  value,
  onChange,
  onFocus,
  onBlur,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const controls = useAnimation();

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    if (onBlur) onBlur(e);
  };

  // Safe Shake Animation when error changes
  useEffect(() => {
    if (error) {
      controls.start({
        x: [0, -4, 4, -4, 4, 0],
        transition: { duration: 0.3 }
      });
    }
  }, [error, controls]);

  const hasValue = value !== undefined && value !== null && String(value).length > 0;
  const isFloating = focused || hasValue;

  const resolvedType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="relative w-full mb-5 flex flex-col font-cairo">
      <motion.div animate={controls} className="relative w-full">
        {/* Floating Label */}
        <span
          className={`absolute pointer-events-none transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none right-4 top-1/2 -translate-y-1/2 origin-right text-[#F2EDE6]/45
            ${isFloating ? 'top-2.5 text-xs text-[#FF7A00] font-medium' : 'text-sm'}
          `}
          style={{
            transform: isFloating 
              ? 'translateY(-100%) scale(0.85)' 
              : 'translateY(-50%)',
          }}
        >
          {label}
        </span>

        {/* Input Field */}
        <input
          type={resolvedType}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`w-full h-[54px] pt-4 px-4 bg-white/[0.02] border rounded-xl text-[#F2EDE6] text-sm font-sans transition-all duration-200 focus:outline-none placeholder-transparent select-text
            ${error 
              ? 'border-[#FF8A4C]/60 focus:border-[#FF8A4C] bg-[#FF8A4C]/[0.02]' 
              : focused 
                ? 'border-[#FF7A00]/50 shadow-[0_0_0_3px_rgba(255,122,0,0.1),0_0_24px_rgba(255,122,0,0.08)] bg-white/[0.04]' 
                : 'border-white/10 hover:border-white/15'
            }
            ${className}
          `}
          {...props}
        />

        {/* Password toggle icon */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-1 text-[#F2EDE6]/40 hover:text-[#FF7A00] transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}

        {/* Valid State Icon (Green / Orange Checkmark) */}
        {isValid && !error && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF7A00] flex items-center justify-center">
            <Check className="w-4 h-4 text-[#FF7A00] stroke-[3]" />
          </div>
        )}
      </motion.div>

      {/* Validation micro-copy */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs text-[#FF8A4C]/90 mt-1 right-2 absolute -bottom-5"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};
