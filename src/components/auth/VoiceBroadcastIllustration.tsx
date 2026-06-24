import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AudioLines } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PlatformNode {
  name: string;
  color: string;
  text: string;
  angle: number; // degrees for orbit placement
}
const PlatformLogo: React.FC<{ name: string; isActive: boolean; color: string }> = ({ name, isActive, color }) => {
  const size = 18;
  switch (name) {
    case 'Spotify':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#1ED760' : color}><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>;
    case 'Apple Podcasts':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#872CFF' : color}><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5c2.071 0 3.75 1.679 3.75 3.75S14.071 12 12 12s-3.75-1.679-3.75-3.75S9.929 4.5 12 4.5zm0 15.75c-2.625 0-4.963-1.178-6.563-3.038.356-1.725 1.5-3.15 3.038-3.938.656.338 1.388.526 2.025.526h3c.637 0 1.369-.188 2.025-.526 1.538.788 2.682 2.213 3.038 3.938C16.963 18.072 14.625 19.25 12 19.25z"/><circle cx="12" cy="8.25" r="2.25"/></svg>;
    case 'YouTube':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#FF0000' : color}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
    case 'TikTok':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#FFFFFF' : color}><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
    case 'LinkedIn':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#0A66C2' : color}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
    case 'Instagram':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={isActive ? '#E1306C' : color}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>;
    default:
      return <span className="text-[9px] font-bold">{name.substring(0, 2).toUpperCase()}</span>;
  }
};
export const VoiceBroadcastIllustration: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activePlatformIndex, setActivePlatformIndex] = useState(0);

  // Define 6 target platforms positioned in an orbit (angles in degrees)
  const platforms: PlatformNode[] = [
    { name: 'Spotify', color: 'rgba(30, 215, 96, 0.15)', text: '#1ED760', angle: 0 },
    { name: 'Apple Podcasts', color: 'rgba(135, 44, 255, 0.15)', text: '#872CFF', angle: 60 },
    { name: 'YouTube', color: 'rgba(255, 0, 0, 0.12)', text: '#FF0000', angle: 120 },
    { name: 'TikTok', color: 'rgba(255, 255, 255, 0.05)', text: '#FFFFFF', angle: 180 },
    { name: 'LinkedIn', color: 'rgba(10, 102, 194, 0.15)', text: '#0A66C2', angle: 240 },
    { name: 'Instagram', color: 'rgba(225, 48, 108, 0.15)', text: '#E1306C', angle: 300 }
  ];

  // Rotate through platforms to fire data transit pulses sequentially
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePlatformIndex((prev) => (prev + 1) % platforms.length);
    }, 2000); // Transitions through all 6 in 12 seconds exactly

    return () => clearInterval(interval);
  }, [platforms.length]);

  const activePlatform = platforms[activePlatformIndex];
  const headline = lang === 'ar' ? 'حلقة واحدة. صدى لا ينتهي.' : 'One episode. Infinite resonance.';

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[300px] md:min-h-[500px]">
      
      {/* 40-second subtle rotating outer thin ring */}
      <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-white/[0.02] pointer-events-none animate-[spin_40s_linear_infinite]" />
      
      {/* 20-second subtle secondary copper ring */}
      <div 
        className="absolute w-[220px] h-[220px] md:w-[300px] md:h-[300px] rounded-full border border-dashed border-[#FF7A00]/5 pointer-events-none"
        style={{ animation: 'spin 20s linear infinite reverse' }}
      />

      {/* Main Container - SVG Layer & HTML Overlay */}
      <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center select-none">
        
        {/* SVG connection lines and travel pulses */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
          <defs>
            <radialGradient id="pulse-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="1" />
              <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Render lines to each orbital platform */}
          {platforms.map((plat, idx) => {
            const rad = (plat.angle * Math.PI) / 180;
            const radius = 130; // Radius of orbit
            const x2 = 200 + radius * Math.cos(rad);
            const y2 = 200 + radius * Math.sin(rad);

            // Path ID for offset animations
            const linePathId = `line-path-${idx}`;
            return (
              <g key={`lines-${idx}`}>
                {/* Thin, elegant backing line */}
                <path
                  id={linePathId}
                  d={`M 200,200 L ${x2},${y2}`}
                  stroke="rgba(255, 122, 0, 0.16)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out-expo"
                />

                {/* Pulsing travel beam on the active path */}
                {activePlatformIndex === idx && (
                  <motion.circle
                    r="5"
                    fill="url(#pulse-glow)"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    transition={{
                      duration: 1.0, 
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatDelay: 0.5
                    }}
                    style={{
                      offsetPath: `path('M 200,200 L ${x2},${y2}')`,
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* ORBIT NODES (HTML Overlay) */}
        {platforms.map((plat, idx) => {
          const rad = (plat.angle * Math.PI) / 180;
          const radius = 130; 
          const x = radius * Math.cos(rad);
          const y = radius * Math.sin(rad);

          const isActive = idx === activePlatformIndex;

          return (
            <motion.div
              key={`plat-node-${idx}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 * idx, duration: 0.5, type: 'spring' }}
              className="absolute flex flex-col items-center justify-center transition-all duration-300"
              style={{
                top: `calc(50% + ${y}px - 22px)`,
                left: `calc(50% + ${x}px - 22px)`,
              }}
            >
              {/* Outer Glow container */}
              <motion.div
                animate={isActive ? {
                  scale: [1, 1.15, 1],
                  boxShadow: [
                    `0 0 0 0px ${plat.color}`,
                    `0 0 16px 4px ${plat.color}`,
                    `0 0 0 0px ${plat.color}`
                  ]
                } : {}}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 backdrop-blur-md"
                style={{
                  backgroundColor: isActive ? plat.color : 'rgba(255, 255, 255, 0.02)',
                  borderColor: isActive ? plat.text : 'rgba(255,255,255,0.06)'
                }}
              >
                <PlatformLogo name={plat.name} isActive={isActive} color={plat.text} />
              </motion.div>

              {/* Minimal caption */}
              <span 
                className="mt-1 text-[8px] font-mono tracking-wider opacity-40 transition-opacity duration-300"
                style={{ color: isActive ? '#FFFFFF' : '#8A8A93', opacity: isActive ? 1 : 0.4 }}
              >
                {plat.name}
              </span>
            </motion.div>
          );
        })}

        {/* INNER VOICE CORE */}
        <div className="absolute w-[80px] h-[80px] rounded-full glass-panel flex items-center justify-center z-10 p-0.5 border-white/10 glow-orange">
          <div className="absolute inset-0 bg-[#FF7A00]/5 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <motion.div 
            animate={{
              scale: [0.98, 1.08, 0.98],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full rounded-full bg-gradient-to-tr from-[#FF7A00]/20 to-[#FF9130]/10 flex items-center justify-center border border-[#FF7A00]/25"
          >
            <AudioLines className="w-[30px] h-[30px] text-[#FF7A00] animate-pulse" />
          </motion.div>
        </div>

      </div>

      {/* Floating explanatory caption at bottom */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-2 text-center text-sm md:text-base font-medium tracking-wide text-white/50 px-6 max-w-sm"
      >
        {headline}
      </motion.p>
    </div>
  );
};
export default VoiceBroadcastIllustration;
