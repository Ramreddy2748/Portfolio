import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { profile } from '@/data/profile';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Live agent', href: '#agent' },
  { label: 'Fit check', href: '#match' },
  { label: 'Notes', href: '#notes' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Header = () => {
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // Highlight the link for whichever section crosses the middle of the viewport.
  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <nav className="wide flex h-14 items-center justify-between text-sm">
        <a href="#top" className="font-semibold tracking-tight">
          Venkata <span className="text-muted-foreground font-normal">Seelam</span>
        </a>
        <div className="flex items-center gap-6 text-muted-foreground">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'location' : undefined}
              className={`relative hidden md:inline transition-colors hover:text-foreground ${active === l.href ? 'text-foreground' : ''}`}
            >
              {l.label}
              {active === l.href && (
                <motion.span layoutId="nav-active" className="absolute -bottom-[19px] left-0 right-0 h-px bg-primary" />
              )}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Resume
          </a>
        </div>
      </nav>
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-primary to-violet"
        aria-hidden
      />
    </header>
  );
};
