import type { MouseEvent } from 'react';

/** Tracks the cursor inside a `.spotlight` card so its glow follows the pointer. */
export const spot = (e: MouseEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - r.left}px`);
  el.style.setProperty('--y', `${e.clientY - r.top}px`);
};
