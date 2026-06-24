import { useState, useEffect } from 'react';

interface WaveformProps {
  isPlaying: boolean;
  barsCount?: number;
  color?: string;
  speedMultiplier?: number;
}

export default function Waveform({
  isPlaying,
  barsCount = 28,
  color = 'bg-primary-orange',
  speedMultiplier = 1,
}: WaveformProps) {
  const [heights, setHeights] = useState<number[]>([]);

  // Initialize static heights first
  useEffect(() => {
    const initial: number[] = [];
    for (let i = 0; i < barsCount; i++) {
      // Create a nice parabolic or random envelope
      const centerFactor = 1 - Math.abs(i - barsCount / 2) / (barsCount / 2);
      initial.push(Math.max(15, Math.floor(centerFactor * 75 + Math.random() * 20)));
    }
    setHeights(initial);
  }, [barsCount]);

  // Update heights if playing
  useEffect(() => {
    if (!isPlaying) return;

    const intervalVal = 100 / speedMultiplier;
    const interval = setInterval(() => {
      setHeights((prev) =>
        prev.map((h, i) => {
          const centerFactor = 1 - Math.abs(i - barsCount / 2) / (barsCount / 2);
          const baseHeight = centerFactor * 70;
          const fluctuation = Math.random() * 30;
          return Math.max(10, Math.floor(baseHeight + fluctuation));
        })
      );
    }, intervalVal);

    return () => clearInterval(interval);
  }, [isPlaying, speedMultiplier, barsCount]);

  return (
    <div className="flex items-end justify-center gap-[3px] h-20 w-full px-2 overflow-hidden" id="audio-waveform-bars">
      {heights.map((height, index) => (
        <div
          key={index}
          className={`${color} rounded-full transition-all duration-[120ms] ease-out-expo`}
          style={{
            height: isPlaying ? `${height}%` : '20%',
            width: '6px',
            opacity: isPlaying ? 0.3 + (height / 100) * 0.7 : 0.3,
          }}
        />
      ))}
    </div>
  );
}
