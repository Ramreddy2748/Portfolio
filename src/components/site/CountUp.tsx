import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/** Counts the number inside a stat like "10K+" or "~99.9%" up from zero when it scrolls into view. */
export const CountUp = ({ value, duration = 1200 }: { value: string; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const m = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m || !inView || reduce) return;
    const target = parseFloat(m[2]);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, duration]);

  if (!m || reduce) return <span ref={ref}>{value}</span>;
  const decimals = m[2].split('.')[1]?.length ?? 0;
  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      {m[1]}
      {n.toFixed(decimals)}
      {m[3]}
    </span>
  );
};
