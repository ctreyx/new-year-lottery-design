import { useState, useEffect } from 'react';
import { cn } from './utils/cn';
import { Fireworks } from './components/Fireworks';
import { RedEnvelope } from './components/RedEnvelope';
import { LuckyWheel } from './components/LuckyWheel';
import { WinningModal } from './components/WinningModal';
import { Lantern } from './components/Lantern';

export interface Prize {
  id: number;
  name: string;
  emoji: string;
  probability: number;
  color: string;
}

const prizes: Prize[] = [
  { id: 1, name: '特等奖', emoji: '👑', probability: 0.02, color: 'from-yellow-300 to-yellow-600' },
  { id: 2, name: '一等奖', emoji: '🏆', probability: 0.05, color: 'from-yellow-400 to-orange-500' },
  { id: 3, name: '二等奖', emoji: '💎', probability: 0.08, color: 'from-blue-400 to-cyan-600' },
  { id: 4, name: '三等奖', emoji: '🎁', probability: 0.12, color: 'from-purple-400 to-purple-600' },
  { id: 5, name: '红包奖', emoji: '🧧', probability: 0.15, color: 'from-red-400 to-red-600' },
  { id: 6, name: '福袋奖', emoji: '🎉', probability: 0.18, color: 'from-pink-400 to-pink-600' },
  { id: 7, name: '幸运奖', emoji: '🍀', probability: 0.15, color: 'from-green-400 to-green-600' },
  { id: 8, name: '鼓励奖', emoji: '⭐', probability: 0.15, color: 'from-indigo-400 to-indigo-600' },
  { id: 9, name: '再来一次', emoji: '🔄', probability: 0.10, color: 'from-orange-400 to-orange-600' },
];

export function App() {
  const [chances, setChances] = useState(10);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showRedEnvelope, setShowRedEnvelope] = useState(false);
  const [wonPrize, setWonPrize] = useState<Prize | null>(null);
  const [winningHistory, setWinningHistory] = useState<Prize[]>([]);
  const [showWinningModal, setShowWinningModal] = useState(false);

  useEffect(() => {
    // 初始动画
    setShowRedEnvelope(true);
    setShowFireworks(true);
    
    const timer = setTimeout(() => {
      setShowRedEnvelope(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const getRandomPrize = (): Prize => {
    const random = Math.random();
    let cumulativeProbability = 0;
    
    for (const prize of prizes) {
      cumulativeProbability += prize.probability;
      if (random <= cumulativeProbability) {
        return prize;
      }
    }
    
    return prizes[prizes.length - 1];
  };

  const handleSpin = () => {
    if (chances <= 0 || isSpinning) return;
    
    setIsSpinning(true);
    setChances(prev => prev - 1);
    
    // 模拟抽奖过程
    setTimeout(() => {
      const prize = getRandomPrize();
      setWonPrize(prize);
      setWinningHistory(prev => [prize, ...prev].slice(0, 10));
      setIsSpinning(false);
      setShowWinningModal(true);
      
      // 触发烟花效果
      if (prize.id <= 3) {
        setShowFireworks(true);
        setTimeout(() => setShowFireworks(false), 3000);
      }
      
      // 如果是"再来一次"，增加一次抽奖机会
      if (prize.id === 9) {
        setChances(prev => prev + 1);
      }
    }, 3000);
  };

  const addChances = () => {
    setChances(prev => prev + 5);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-yellow-900">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-yellow-300"
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      {/* 灯笼装饰 */}
      <Lantern position="left" delay={0} />
      <Lantern position="right" delay={1} />

      {/* 烟花效果 */}
      {showFireworks && <Fireworks />}

      {/* 红包雨 */}
      {showRedEnvelope && <RedEnvelope />}

      {/* 主内容 */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* 标题 */}
        <div className="text-center mb-8 animate-bounce-slow">
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-red-500 mb-4 drop-shadow-2xl">
            🎊 新年幸运大抽奖 🎊
          </h1>
          <p className="text-2xl text-yellow-200 font-semibold tracking-wider">
            2026  风驰马蹄迎新岁 福运连连
          </p>
        </div>

        {/* 游戏区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* 左侧 - 奖品列表 */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-gradient-to-br from-red-600/80 to-yellow-600/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-4 border-yellow-400">
              <h2 className="text-2xl font-bold text-yellow-100 mb-4 flex items-center gap-2">
                🏅 奖品列表
              </h2>
              <div className="space-y-2">
                {prizes.map((prize) => (
                  <div
                    key={prize.id}
                    className={cn(
                      'p-4 rounded-xl bg-gradient-to-r shadow-lg transform hover:scale-105 transition-all duration-300',
                      prize.color
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{prize.emoji}</span>
                      <div className="flex-1">
                        <div className="text-white font-bold text-lg">{prize.name}</div>
                        <div className="text-white/80 text-sm">
                          概率: {(prize.probability * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 中间 - 抽奖转盘 */}
          <div className="lg:col-span-1 flex flex-col items-center gap-6">
            <div className="bg-gradient-to-br from-yellow-400/20 to-red-400/20 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-yellow-400 w-full">
              <div className="text-center mb-6">
                <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full px-8 py-4 shadow-xl border-4 border-yellow-300">
                  <p className="text-white font-bold text-xl">剩余次数</p>
                  <p className="text-5xl font-black text-red-600">{chances}</p>
                </div>
              </div>

              <LuckyWheel 
                prizes={prizes} 
                isSpinning={isSpinning}
                onSpin={handleSpin}
              />

              <button
                onClick={handleSpin}
                disabled={chances <= 0 || isSpinning}
                className={cn(
                  'w-full mt-6 py-6 rounded-2xl font-bold text-2xl shadow-2xl transform transition-all duration-300 border-4',
                  chances > 0 && !isSpinning
                    ? 'bg-gradient-to-r from-yellow-400 to-red-500 hover:from-yellow-500 hover:to-red-600 text-white border-yellow-300 hover:scale-105 hover:shadow-yellow-400/50 animate-pulse'
                    : 'bg-gray-400 text-gray-600 cursor-not-allowed border-gray-500'
                )}
              >
                {isSpinning ? '🎯 抽奖中...' : chances > 0 ? '🎲 立即抽奖' : '😢 次数用完'}
              </button>

              <button
                onClick={addChances}
                className="w-full mt-4 py-4 rounded-2xl font-bold text-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-purple-300"
              >
                💰 获取更多次数 (+5)
              </button>
            </div>
          </div>

          {/* 右侧 - 中奖记录 */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-red-600/80 to-yellow-600/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-4 border-yellow-400 h-full">
              <h2 className="text-2xl font-bold text-yellow-100 mb-4 flex items-center gap-2">
                📜 中奖记录
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
                {winningHistory.length === 0 ? (
                  <div className="text-center py-12 text-yellow-200">
                    <p className="text-4xl mb-4">🎁</p>
                    <p className="text-lg">快来试试手气吧！</p>
                  </div>
                ) : (
                  winningHistory.map((prize, index) => (
                    <div
                      key={index}
                      className={cn(
                        'p-4 rounded-xl bg-gradient-to-r shadow-lg animate-slide-in',
                        prize.color
                      )}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{prize.emoji}</span>
                        <div className="flex-1">
                          <div className="text-white font-bold text-lg">{prize.name}</div>
                          <div className="text-white/70 text-sm">
                            第 {winningHistory.length - index} 次抽奖
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 底部祝福语 */}
        <div className="text-center">
          <p className="text-yellow-300 text-xl font-semibold animate-pulse">
            ✨ 祝您新年快乐，万事如意，大吉大利！ ✨
          </p>
        </div>
      </div>

      {/* 中奖弹窗 */}
      {showWinningModal && wonPrize && (
        <WinningModal
          prize={wonPrize}
          onClose={() => setShowWinningModal(false)}
        />
      )}

      {/* 自定义样式 */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.5s ease-out forwards;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 215, 0, 0.5);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 215, 0, 0.7);
        }
      `}</style>
    </div>
  );
}
