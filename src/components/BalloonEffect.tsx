import { useEffect, useState } from 'react';

// A formal, clean SVG balloon graphic
const BalloonIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C7.58172 2 4 5.58172 4 10C4 15.3333 12 24 12 24C12 24 20 15.3333 20 10C20 5.58172 16.4183 2 12 2Z" fill="currentColor" opacity="0.85"/>
    <path d="M12 24V34" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
  </svg>
);

export default function BalloonEffect() {
  const [particles, setParticles] = useState<{id: number, left: string, delay: string, duration: string, size: number, color: string}[]>([]);
  
  // Sophisticated, formal muted colors for balloons
  const colors = [
    'text-rose-400', 
    'text-amber-500', 
    'text-emerald-500', 
    'text-sky-500', 
    'text-indigo-400'
  ];

  useEffect(() => {
    // Generate particles that will complete their animation within the ~5 second window
    const newParticles = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 1}s`, // 0 to 1s delay
      duration: `${3 + Math.random() * 1}s`, // 3 to 4s duration
      size: 28 + Math.random() * 16, // Medium size: ~28px - 44px
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map(p => (
        <div
          key={p.id}
          className={`absolute -bottom-16 animate-float ${p.color}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        >
          <BalloonIcon size={p.size} />
        </div>
      ))}
    </div>
  );
}
