import { useEffect, useState } from 'react';
import { cn } from '../utils/cn';
import type { Prize } from '../App';

interface WinningModalProps {
  prize: Prize;
  onClose: () => void;
}

export function WinningModal({ prize, onClose }: WinningModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300',
        isVisible ? 'bg-black/70 backdrop-blur-sm' : 'bg-black/0'
      )}
      onClick={handleClose}
    >
      <div
        className={cn(
          'relative bg-gradient-to-br from-red-500 via-yellow-500 to-red-600 rounded-3xl p-8 max-w-md w-full shadow-2xl border-8 border-yellow-400 transform transition-all duration-500',
          isVisible ? 'scale-100 rotate-0 opacity-100' : 'scale-0 rotate-180 opacity-0'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 装饰性爆炸效果 */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 bg-yellow-300 rounded-full animate-explode"
              style={{
                left: '50%',
                top: '50%',
                animationDelay: `${i * 0.1}s`,
                transform: `rotate(${i * 30}deg) translateY(-100px)`,
              }}
            />
          ))}
        </div>

        {/* 内容 */}
        <div className="relative z-10 text-center">
          <div className="mb-6">
            <div className="text-2xl font-bold text-yellow-100 mb-4 animate-bounce">
              🎉 恭喜您获得 🎉
            </div>
            <div className="text-8xl mb-6 animate-prize-bounce">
              {prize.emoji}
            </div>
            <div className="text-4xl font-black text-white mb-2 drop-shadow-lg">
              {prize.name}
            </div>
            <div className="text-xl text-yellow-100">
              {prize.id === 1 && '🏆 超级幸运！特等大奖！'}
              {prize.id === 2 && '💎 太棒了！一等大奖！'}
              {prize.id === 3 && '🎁 恭喜！二等奖！'}
              {prize.id === 4 && '🧧 不错！三等奖！'}
              {prize.id === 5 && '🎉 幸运加持！'}
              {prize.id === 6 && '🎈 感谢参与！'}
              {prize.id === 7 && '🔄 再接再厉，再来一次！'}
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-red-700 font-bold text-xl rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-yellow-300"
          >
            太好了！继续抽奖
          </button>
        </div>

        {/* 闪光效果 */}
        <div className="absolute inset-0 rounded-3xl animate-shine pointer-events-none" />

        <style>{`
          @keyframes explode {
            0% {
              opacity: 1;
              transform: rotate(var(--rotation, 0deg)) translateY(0);
            }
            100% {
              opacity: 0;
              transform: rotate(var(--rotation, 0deg)) translateY(-200px);
            }
          }
          
          .animate-explode {
            animation: explode 1.5s ease-out forwards;
          }
          
          @keyframes prize-bounce {
            0%, 100% {
              transform: translateY(0) scale(1);
            }
            25% {
              transform: translateY(-20px) scale(1.1);
            }
            50% {
              transform: translateY(0) scale(1);
            }
            75% {
              transform: translateY(-10px) scale(1.05);
            }
          }
          
          .animate-prize-bounce {
            animation: prize-bounce 2s ease-in-out infinite;
          }
          
          @keyframes shine {
            0% {
              background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%);
              background-size: 200% 200%;
              background-position: -100% 0;
            }
            50% {
              background-position: 100% 0;
            }
            100% {
              background-position: 200% 0;
            }
          }
          
          .animate-shine {
            animation: shine 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
