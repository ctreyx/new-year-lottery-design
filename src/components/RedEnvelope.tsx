import { useEffect, useState } from 'react';

interface Envelope {
  id: number;
  x: number;
  delay: number;
  duration: number;
}

export function RedEnvelope() {
  const [envelopes, setEnvelopes] = useState<Envelope[]>([]);

  useEffect(() => {
    const newEnvelopes: Envelope[] = [];

    for (let i = 0; i < 30; i++) {
      newEnvelopes.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 3 + 5,
      });
    }

    setEnvelopes(newEnvelopes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {envelopes.map((envelope) => (
        <div
          key={envelope.id}
          className="absolute text-4xl animate-fall"
          style={{
            left: `${envelope.x}%`,
            top: '-10%',
            animationDelay: `${envelope.delay}s`,
            animationDuration: `${envelope.duration}s`,
          }}
        >
          🧧
        </div>
      ))}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0.5;
          }
        }
        
        .animate-fall {
          animation: fall 5s linear forwards;
        }
      `}</style>
    </div>
  );
}
