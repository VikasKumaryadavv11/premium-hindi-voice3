import React from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  frequencyData?: number[];
  progressPercent?: number;
  barCount?: number;
  accentColor?: 'orange' | 'cyan' | 'purple' | 'emerald';
  height?: number;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  frequencyData,
  progressPercent = 0,
  barCount = 36,
  accentColor = 'orange',
  height = 48,
}) => {
  // Generate active bars or idle wave
  const bars = Array.from({ length: barCount }, (_, index) => {
    let value = 18;
    if (isPlaying) {
      if (frequencyData && frequencyData.length > 0) {
        const dataIndex = Math.floor((index / barCount) * frequencyData.length);
        value = frequencyData[dataIndex] || 25;
      } else {
        // dynamic algorithmic bounce
        const t = (Date.now() / 200) + index * 0.3;
        value = 25 + Math.sin(t) * 45 + Math.cos(t * 1.5) * 20;
      }
    } else {
      // gentle resting sound wave curve
      const center = barCount / 2;
      const dist = Math.abs(index - center);
      value = Math.max(12, 45 - dist * 2 + Math.sin(index * 0.6) * 10);
    }
    return Math.max(10, Math.min(100, value));
  });

  const getGradient = (index: number) => {
    const isPastProgress = (index / barCount) * 100 <= progressPercent;
    
    if (accentColor === 'cyan') {
      return isPastProgress
        ? 'from-cyan-400 to-blue-500 shadow-cyan-500/50'
        : 'from-cyan-900/60 to-slate-800';
    }
    if (accentColor === 'purple') {
      return isPastProgress
        ? 'from-purple-400 to-indigo-500 shadow-purple-500/50'
        : 'from-purple-900/60 to-slate-800';
    }
    if (accentColor === 'emerald') {
      return isPastProgress
        ? 'from-emerald-400 to-teal-500 shadow-emerald-500/50'
        : 'from-emerald-900/60 to-slate-800';
    }
    // Default saffron/orange
    return isPastProgress
      ? 'from-orange-400 to-amber-500 shadow-orange-500/50'
      : isPlaying
      ? 'from-orange-500/80 to-amber-600/70'
      : 'from-slate-700 to-slate-800';
  };

  return (
    <div
      className="flex items-center justify-between gap-[2px] sm:gap-1 w-full px-2 py-1 select-none"
      style={{ height: `${height}px` }}
    >
      {bars.map((barHeight, idx) => {
        const isCurrentPoint = Math.abs((idx / barCount) * 100 - progressPercent) < 3;
        return (
          <div
            key={idx}
            className="flex-1 flex flex-col justify-center items-center h-full"
          >
            <div
              className={`w-full rounded-full transition-all duration-75 bg-gradient-to-t ${getGradient(idx)} ${
                isCurrentPoint && isPlaying ? 'scale-110 shadow-lg ring-1 ring-white/50' : ''
              }`}
              style={{
                height: `${Math.max(12, barHeight)}%`,
                minHeight: '4px',
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
