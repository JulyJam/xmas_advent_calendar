import { useMemo } from 'preact/hooks';
import { createRng } from '../lib/rng';

/** Soft drifting snow; hidden when the player prefers reduced motion. */
export function Snow({ count = 36 }: { count?: number }) {
  const flakes = useMemo(() => {
    const rng = createRng(2026);
    return Array.from({ length: count }, () => ({
      left: rng() * 100,
      size: 3 + rng() * 6,
      duration: 12 + rng() * 16,
      delay: -rng() * 28,
      drift: (rng() - 0.5) * 80,
      opacity: 0.35 + rng() * 0.5,
    }));
  }, [count]);
  return (
    <div class="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
