import { Snowflake } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SnowflakeEffect() {
  const [particles, setParticles] = useState<{id: number, left: string, delay: string, duration: string, size: number}[]>([]);

  useEffect(() => {
    // Generate particles that will complete their animation within the ~5 second window
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 1.5}s`, // 0 to 1.5s start delay
      duration: `${2.5 + Math.random() * 1}s`, // 2.5s to 3.5s total fall duration
      size: 24 + Math.random() * 12 // Medium size: ~24px - 36px
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute -top-10 animate-fall text-slate-300"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        >
          <Snowflake size={p.size} strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
}
