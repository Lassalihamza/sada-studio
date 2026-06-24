import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { AudioLines, Play, Pause, Activity, CalendarDays } from 'lucide-react';
import { MockProject } from '../../lib/mock/dashboard';

interface AudioVisualizationAreaProps {
  projects: MockProject[];
  id?: string;
}

export const AudioVisualizationArea: React.FC<AudioVisualizationAreaProps> = ({
  projects,
  id,
}) => {
  const { isRtl } = useLanguage();
  const [activePlayId, setActivePlayId] = useState<string | null>(null);

  // Helper to generate random stable peaks for each stream row
  const generateWavePeaks = (title: string) => {
    const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const peaksCount = 45;
    const peaks = [];
    for (let i = 0; i < peaksCount; i++) {
      const height = Math.abs(Math.sin(hash + i * 0.15)) * 32 + 4;
      peaks.push(height);
    }
    return peaks;
  };

  const projectWaves = useMemo(() => {
    return projects.map((p, index) => {
      const hoursAgo = Math.floor((index + 1) * 3.5);
      return {
        ...p,
        peaks: generateWavePeaks(p.title),
        hoursAgo,
      };
    });
  }, [projects]);

  const toggleMockPlayback = (projectId: string) => {
    if (activePlayId === projectId) {
      setActivePlayId(null);
    } else {
      setActivePlayId(projectId);
    }
  };

  return (
    <div
      id={id || 'audio-viz-dashboard-area'}
      className="audio-viz-area p-6 md:p-8 rounded-[24px] bg-white/[0.015] border border-white/5 relative overflow-hidden select-none"
    >
      {/* Background ambient noise grid */}
      <div className="absolute inset-0 bg-grid-overlay opacity-[0.08] pointer-events-none" />

      {/* Title */}
      <div className="flex flex-col items-start text-right w-full mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary-orange animate-pulse" />
          <h3 className="text-base md:text-xl font-bold text-white">
            {isRtl ? 'بصمات حلقاتك الصوتية المتكاملة' : 'Integrated Audio Fingerprints'}
          </h3>
        </div>
        <p className="text-xs text-white/50 mt-1">
          {isRtl
            ? 'كل مشروع يمتلك موجة توقيع ذكية تختلف بتفاصيلها الصوتية وجدولة معالجتها.'
            : 'Each active recording is tagged with a unique wave profile calculated in the cloud.'}
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="py-8 text-center text-xs text-white/30 font-mono">
          {isRtl ? 'في انتظار رفع المقطع الصوتي الأول لمعاينة البصمة...' : 'Awaiting first wave stream processing...'}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {projectWaves.map((proj, idx) => {
            const isPlaying = activePlayId === proj.id;
            return (
              <div
                key={proj.id}
                className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border border-white/5 hover:border-primary-orange/20 bg-white/[0.005] hover:bg-white/[0.02]/30 transition-all duration-300"
              >
                {/* Meta details (Right side in Arabic, represents metadata) */}
                <div className="flex flex-col items-start md:text-right w-full md:w-[220px] order-2 md:order-none">
                  <h4 className="text-xs md:text-sm font-semibold truncate w-full text-bone group-hover:text-primary-orange transition-colors">
                    {proj.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-white/40 font-mono">
                    <CalendarDays className="w-3 h-3 text-primary-orange/40" />
                    <span>
                      {isRtl ? `تحديث منذ ${proj.hoursAgo} ساعات` : `${proj.hoursAgo} hours ago`}
                    </span>
                  </div>
                </div>

                {/* Simulated DAW Interactive waveform track */}
                <div className="flex-1 h-[48px] bg-[#0F0F14] rounded-lg border border-white/5 p-1 relative flex items-center justify-center overflow-hidden">
                  
                  {/* Background channel label */}
                  <div className="absolute right-3.5 text-[9px] font-mono text-white/10 select-none z-0">
                    CH {idx + 1} // MASTER AUDIO
                  </div>

                  {/* Wave Peaks Grid */}
                  <div className="flex items-center justify-between w-full h-[32px] px-4 relative z-10">
                    {proj.peaks.map((height, peakIdx) => {
                      // Generate a slow, organic float animation if playing, or static delay if hovered
                      const animDelay = `${peakIdx * 0.05}s`;
                      const activeHeightMultiplier = isPlaying ? 1.3 : 1.0;
                      
                      return (
                        <div
                          key={peakIdx}
                          className={`w-[3.5px] rounded-full transition-all duration-300 ${
                            isPlaying
                              ? 'bg-[#FF7A00] animate-waveFloat shadow-[0_0_8px_rgba(255,122,0,0.5)]'
                              : 'bg-white/20 group-hover:bg-[#FF7A00]/50'
                          }`}
                          style={{
                            height: `${Math.min(height * activeHeightMultiplier, 100)}%`,
                            animationDelay: isPlaying ? animDelay : undefined,
                            animationDuration: isPlaying ? '0.8s' : undefined,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Playback hovering controls overlay */}
                  <div className="absolute inset-0 bg-[#0B0B0F]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                    <button
                      onClick={() => toggleMockPlayback(proj.id)}
                      className="w-8 h-8 rounded-full bg-primary-orange text-black flex items-center justify-center hover:scale-105 transition-all text-xs cursor-pointer shadow-md"
                    >
                      {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
                    </button>
                    <span className="text-[10px] text-white/70 ml-2.5 font-mono mr-2.5">
                      {isPlaying ? (isRtl ? 'جاري الاستماع...' : 'Playing preview...') : (isRtl ? 'معاينة الموجة' : 'Preview audio')}
                    </span>
                  </div>
                </div>

                {/* Left side Duration (Arabic: Left side) */}
                <div className="flex items-center gap-1.5 md:text-left font-mono text-xs text-white/55 w-[60px] justify-end order-1 md:order-none">
                  <AudioLines className="w-3.5 h-3.5 text-primary-orange/60" />
                  <span>{proj.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Magnetic line draw (draws once on layout mounting) */}
      <div className="w-full mt-6 opacity-[0.18]" id="magnic-divider-viz">
        <svg viewBox="0 0 1000 12" className="w-full h-[6px] text-primary-orange">
          <line
            x1="0"
            y1="6"
            x2="1000"
            y2="6"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            className="soundwave-line"
            style={{
              animation: 'shimmer 3s ease-out forwards',
              strokeDashoffset: 0,
            }}
          />
        </svg>
      </div>
    </div>
  );
};
