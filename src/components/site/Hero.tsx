import { Github, Linkedin, Mail, FileText, ArrowDown, ArrowRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { heroStats } from '@/data/content';
import { Reveal } from './Reveal';
import { CountUp } from './CountUp';
import { spot } from '@/lib/spotlight';

const links = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

export const Hero = () => (
  <section id="top" className="relative overflow-hidden">
    <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden />
    <div className="wide relative pt-16 pb-20 sm:pt-24">
      <Reveal className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Open to full-time roles from Dec 2026 · San Jose, CA
          </p>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
            Software Engineer
            <br />
            <span className="gradient-text">Backend Systems &amp; Applied AI</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            I'm <span className="text-foreground">Venkata Ramireddy Seelam</span>. I build production backends and AI agents
            that are measured, cited and monitored: from Kubernetes services at 99.9% uptime to multi-agent systems with an
            audit trail for every answer.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              See case studies <ArrowDown size={15} />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-5 py-2.5 text-sm font-medium hover:border-primary"
            >
              <FileText size={15} /> Resume
            </a>
            <div className="flex items-center gap-1 pl-1">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-lg p-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <a href="#match" className="group mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            Hiring? Paste your job description and see how I match
            <ArrowRight size={14} className="text-primary transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="relative shrink-0 self-start lg:self-center">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary to-violet opacity-70 blur-md" aria-hidden />
          <img
            src="/profile.jpeg"
            alt={profile.name}
            className="relative h-28 w-28 sm:h-36 sm:w-36 lg:h-56 lg:w-56 rounded-full object-cover ring-2 ring-background"
          />
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {heroStats.map((s) => (
          <div key={s.label} onMouseMove={spot} className="card spotlight bg-card/70 p-4 sm:p-5 backdrop-blur">
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight">
              <CountUp value={s.value} />
            </p>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-snug">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);
