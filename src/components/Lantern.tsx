interface LanternProps {
  position: 'left' | 'right';
  delay: number;
}

export function Lantern({ position, delay }: LanternProps) {
  return (
    <div
      className={`fixed top-8 ${position === 'left' ? 'left-8' : 'right-8'} z-30 animate-swing`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative">
        {/* 绳子 */}
        <div className="absolute left-1/2 -translate-x-1/2 w-1 h-12 bg-yellow-700 -top-12" />
        
        {/* 灯笼主体 */}
        <div className="relative w-24 h-32">
          {/* 上部装饰 */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gradient-to-b from-yellow-600 to-yellow-700 rounded-t-full" />
          
          {/* 主体 */}
          <div className="absolute top-2 w-full h-28 bg-gradient-to-br from-red-600 via-red-500 to-red-600 rounded-[40%] border-4 border-yellow-600 shadow-2xl overflow-hidden">
            {/* 灯笼纹理 */}
            <div className="absolute inset-0 flex flex-col justify-around py-4">
              <div className="h-1 bg-yellow-500/30" />
              <div className="h-1 bg-yellow-500/30" />
              <div className="h-1 bg-yellow-500/30" />
            </div>
            
            {/* 福字 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-3xl font-black text-yellow-400 drop-shadow-lg">
                福
              </div>
            </div>
            
            {/* 发光效果 */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-red-900/40 animate-glow" />
          </div>
          
          {/* 下部装饰 */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gradient-to-t from-yellow-600 to-yellow-700 rounded-b-full" />
          
          {/* 流苏 */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-gradient-to-b from-yellow-600 to-yellow-400 rounded-full animate-tassel"
                style={{
                  height: `${20 + i * 4}px`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes swing {
          0%, 100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }
        
        .animate-swing {
          animation: swing 3s ease-in-out infinite;
          transform-origin: top center;
        }
        
        @keyframes glow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        @keyframes tassel {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(2px);
          }
        }
        
        .animate-tassel {
          animation: tassel 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
