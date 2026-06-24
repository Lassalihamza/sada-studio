import React, { useMemo } from 'react';

interface WaveformMiniProps {
  seed: string;
  isHovered?: boolean;
  status?: 'completed' | 'processing' | 'failed';
  id?: string;
}

export const WaveformMini: React.FC<WaveformMiniProps> = ({ seed, isHovered, status, id }) => {
  // Generate stable height bars based on seed
  const bars = useMemo(() => {
    const arr = [];
    const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const barCount = 18;

    for (let i = 0; i < barCount; i++) {
      // Calculate pseudo-random height between 20% and 90%
      const value = Math.abs(Math.sin(hash + i * 0.4)) * 70 + 20;
      arr.push(value);
    }
    return arr;
  }, [seed]);

  const getColorClass = () => {
    if (status === 'completed') return 'bg-[#FF7A00]';
    if (status === 'processing') return 'bg-amber-400';
    return 'bg-red-500/60';
  };

  return (
    <div
      id={id || `waveform-mini-${seed}`}
      className="w-full h-[60px] bg-[#0F0F14] rounded-t-xl overflow-hidden flex items-end justify-center gap-[3px] px-3 relative border-b border-white/5"
    >
      {/* Background soft ambient grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:6px_6px]" />

      <div className="flex items-end justify-between w-full h-[36px] relative z-10 select-none">
        {bars.map((height, i) => {
          // Add dynamic float translation if hovered
          const animDelay = `${i * 0.08}s`;
          return (
            <div
              key={i}
              className={`w-[4px] rounded-t-[2px] transition-all duration-300 ${getColorClass()} ${
                isHovered ? 'animate-waveFloat h-full opacity-90' : 'opacity-40'
              }`}
              style={{
                height: `${height}%`,
                animationDelay: isHovered ? animDelay : undefined,
                animationDuration: '1.2s',
                animationIterationCount: 'infinite',
                animationTimingFunction: 'ease-in-out',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
