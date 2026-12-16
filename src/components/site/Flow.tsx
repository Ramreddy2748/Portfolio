import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { Track } from '@/data/content';

const ACCENT = {
  ai: { badge: 'bg-primary text-primary-foreground', node: 'border-primary/60 text-foreground', dot: 'bg-primary shadow-[0_0_10px_hsl(var(--primary))]' },
  backend: { badge: 'bg-violet text-background', node: 'border-violet/60 text-foreground', dot: 'bg-violet shadow-[0_0_10px_hsl(var(--violet))]' },
};

/** Architecture steps as a flow; a pulse walks through each stage while the diagram is on screen. */
export const Flow = ({ steps, track, compact = false }: { steps: string[]; track: Track; compact?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = steps.length;
  const a = ACCENT[track];

  useEffect(() => {
    if (!inView || reduce || paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % n), 1100);
    return () => clearInterval(id);
  }, [inView, reduce, paused, n]);

  const badge = compact ? 'h-5 w-5 text-[10px]' : 'h-6 w-6 text-xs';
  const inset = compact ? 'top-2.5 bottom-2.5 left-2.5' : 'top-3 bottom-3 left-3';

  return (
    <div
      ref={ref}
      className={`relative flex flex-col ${compact ? 'gap-1.5' : 'gap-2.5'}`}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={`absolute w-px bg-border ${inset}`} aria-hidden>
        {!reduce && (
          <span
            className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${a.dot}`}
            style={{
              top: `${n > 1 ? (active / (n - 1)) * 100 : 0}%`,
              transition: active === 0 ? 'none' : 'top 0.9s ease-in-out',
            }}
          />
        )}
      </div>
      {steps.map((s, i) => {
        const on = i === active;
        return (
          <div
            key={s}
            className="relative z-10 flex items-center gap-3"
            onMouseEnter={() => {
              setPaused(true);
              setActive(i);
            }}
          >
            <span
              className={`flex shrink-0 items-center justify-center rounded-md font-mono transition-colors duration-300 ${badge} ${
                on ? a.badge : 'bg-secondary text-muted-foreground'
              }`}
            >
              {i + 1}
            </span>
            <span
              className={`min-w-0 rounded-md border bg-background/70 font-mono transition-colors duration-300 ${
                compact ? 'truncate px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-xs leading-relaxed'
              } ${on ? a.node : 'border-border text-foreground/70'}`}
            >
              {s}
            </span>
          </div>
        );
      })}
    </div>
  );
};
