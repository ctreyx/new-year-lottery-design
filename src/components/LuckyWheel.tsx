import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';
import type { Prize } from '../App';

interface LuckyWheelProps {
  prizes: Prize[];
  isSpinning: boolean;
  onSpin: () => void;
}

export function LuckyWheel({ prizes, isSpinning }: LuckyWheelProps) {
  const [currentIndex, setCurrentIndex] = useState(4); // 从中间开始

  useEffect(() => {
    if (!isSpinning) {
      return;
    }

    let count = 0;
    const totalSpins = 50; // 总转动次数
    
    // 九宫格顺时针路径（跳过中间格子4）：0,1,2,5,8,7,6,3,0...
    const spinPath = [0, 1, 2, 5, 8, 7, 6, 3];
    
    const interval = setInterval(() => {
      count++;
      const pathIndex = count % spinPath.length;
      setCurrentIndex(spinPath[pathIndex]);
      
      if (count >= totalSpins) {
        clearInterval(interval);
      }
    }, 60 + count * 2); // 速度逐渐变慢

    return () => clearInterval(interval);
  }, [isSpinning]);

  return (
    <div className="relative">
      {/* 外层旋转光环效果 */}
      {isSpinning && (
        <div className="absolute inset-0 -m-4 rounded-3xl bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 opacity-50 blur-xl animate-spin-slow"></div>
      )}
      
      <div className="relative grid grid-cols-3 gap-3 p-4 bg-gradient-to-br from-yellow-200 to-red-200 rounded-3xl shadow-2xl border-8 border-yellow-400">
        {prizes.map((prize, index) => {
          const isCenter = index === 4; // 中间格子
          const isCurrent = currentIndex === index && isSpinning;
          
          return (
            <div
              key={prize.id}
              className={cn(
                'aspect-square rounded-2xl flex flex-col items-center justify-center transition-all duration-200 border-4 shadow-lg relative',
                isCurrent
                  ? 'bg-gradient-to-br from-yellow-300 to-yellow-500 border-yellow-600 scale-125 shadow-2xl shadow-yellow-500/70 z-10'
                  : cn('bg-gradient-to-br border-white/50', prize.color),
                isCenter && 'ring-4 ring-white/50'
              )}
            >
              {/* 当前高亮的脉冲效果 */}
              {isCurrent && (
                <div className="absolute inset-0 rounded-2xl bg-white/30 animate-ping"></div>
              )}
              
              <div 
                className={cn(
                  'transition-all duration-300 relative z-10',
                  isCurrent ? 'text-5xl' : 'text-3xl md:text-4xl'
                )}
                style={{
                  transform: isCurrent ? 'rotate(360deg) scale(1.2)' : 'rotate(0deg) scale(1)',
                  transition: 'transform 0.3s ease-out'
                }}
              >
                {prize.emoji}
              </div>
              <div className={cn(
                'text-center px-1 mt-1 font-bold relative z-10',
                isCurrent ? 'text-red-700 text-sm' : 'text-white text-xs',
              )}>
                {prize.name}
              </div>

              {/* 奖品序号 */}
              <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white/80 flex items-center justify-center text-xs font-bold text-gray-700">
                {index + 1}
              </div>
            </div>
          );
        })}
      </div>

      {/* 中心指示器 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
        <div className={cn(
          'w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-yellow-500 border-8 border-white shadow-2xl flex items-center justify-center',
          isSpinning ? 'animate-spin-slow' : ''
        )}>
          <div className="text-center">
            <div className="text-3xl mb-1">🎯</div>
            <div className="text-xs font-bold text-white">抽奖</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
