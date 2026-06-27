import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface MarqueeProps {
  items: (string | { name: string; color: string; text: string })[];
  direction?: 'left' | 'right';
  isPlatform?: boolean;
}

const Marquee: React.FC<MarqueeProps> = ({ items, direction = 'left', isPlatform = false }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isRtl } = useLanguage();

  // في RTL نعكس الاتجاه
  const effectiveDirection = isRtl
    ? (direction === 'left' ? 'right' : 'left')
    : direction;

  // كلا الشريطين يستخدمان نفس الـ keyframe
  // الشريط الثاني يعكس بـ animation-direction: reverse
  const duration = direction === 'left' ? '28s' : '30s';
  const animationDirection = effectiveDirection === 'left' ? 'normal' : 'reverse';

  const renderItem = (item: typeof items[0], key: string) => {
    if (isPlatform && typeof item === 'object') {
      return (
        <span
          key={key}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 font-mono text-xs flex-shrink-0 select-none"
          style={{ backgroundColor: item.color, color: item.text }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: item.text }}
          />
          {item.name}
        </span>
      );
    }
    return (
      <span
        key={key}
        className="inline-flex items-center gap-2 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-xl text-sm text-white/60 font-medium flex-shrink-0 select-none hover:border-primary-orange/40 hover:text-white transition-colors duration-300"
      >
        {item as string}
      </span>
    );
  };

  return (
    <div
      className="relative overflow-hidden w-full"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        direction: 'ltr',
      }}
      onMouseEnter={() => {
        if (trackRef.current) trackRef.current.style.animationPlayState = 'paused';
      }}
      onMouseLeave={() => {
        if (trackRef.current) trackRef.current.style.animationPlayState = 'running';
      }}
    >
      <div
        ref={trackRef}
        className="flex gap-6 w-max"
        style={{
          animationName: 'seamless-left',
          animationDuration: duration,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationDirection: animationDirection,
          willChange: 'transform',
        }}
      >
        {items.map((item, i) => renderItem(item, `a-${i}`))}
        {items.map((item, i) => renderItem(item, `b-${i}`))}
      </div>
    </div>
  );
};

export default Marquee;